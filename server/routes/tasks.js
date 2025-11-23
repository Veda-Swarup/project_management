const express = require('express');
const router = express.Router();
const { check, validationResult } = require('express-validator');
const auth = require('../middleware/auth');
const Task = require('../models/Task');
const Project = require('../models/Project');

// @route   GET api/tasks/project/:projectId
// @desc    Get all tasks for a project
// @access  Private
router.get('/project/:projectId', auth, async (req, res) => {
  try {
    const project = await Project.findById(req.params.projectId);

    if (!project) {
      return res.status(404).json({ msg: 'Project not found' });
    }

    // Check if user is part of the project
    const isOwner = project.owner.toString() === req.user.id;
    const isTeamMember = project.team.some(member => member.user.toString() === req.user.id);

    if (!isOwner && !isTeamMember) {
      return res.status(401).json({ msg: 'Not authorized' });
    }

    const tasks = await Task.find({ project: req.params.projectId })
      .populate('assignedTo', ['name', 'email'])
      .populate('createdBy', ['name', 'email'])
      .sort({ createdAt: -1 });

    res.json(tasks);
  } catch (err) {
    console.error(err.message);
    if (err.kind === 'ObjectId') {
      return res.status(404).json({ msg: 'Project not found' });
    }
    res.status(500).send('Server Error');
  }
});

// @route   GET api/tasks/:id
// @desc    Get task by ID
// @access  Private
router.get('/:id', auth, async (req, res) => {
  try {
    const task = await Task.findById(req.params.id)
      .populate('assignedTo', ['name', 'email'])
      .populate('createdBy', ['name', 'email'])
      .populate('project', ['name']);

    if (!task) {
      return res.status(404).json({ msg: 'Task not found' });
    }

    // Check if user is part of the project
    const project = await Project.findById(task.project._id);
    const isOwner = project.owner.toString() === req.user.id;
    const isTeamMember = project.team.some(member => member.user.toString() === req.user.id);

    if (!isOwner && !isTeamMember) {
      return res.status(401).json({ msg: 'Not authorized' });
    }

    res.json(task);
  } catch (err) {
    console.error(err.message);
    if (err.kind === 'ObjectId') {
      return res.status(404).json({ msg: 'Task not found' });
    }
    res.status(500).send('Server Error');
  }
});

// @route   POST api/tasks
// @desc    Create a task
// @access  Private
router.post(
  '/',
  [
    auth,
    [
      check('title', 'Title is required').not().isEmpty(),
      check('project', 'Project is required').not().isEmpty(),
    ],
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { title, description, project, assignedTo, status, priority, dueDate } = req.body;

    try {
      // Check if project exists and user has access
      const projectDoc = await Project.findById(project);

      if (!projectDoc) {
        return res.status(404).json({ msg: 'Project not found' });
      }

      const isOwner = projectDoc.owner.toString() === req.user.id;
      const isTeamMember = projectDoc.team.some(member => member.user.toString() === req.user.id);

      if (!isOwner && !isTeamMember) {
        return res.status(401).json({ msg: 'Not authorized to create task in this project' });
      }

      const newTask = new Task({
        title,
        description,
        project,
        assignedTo: assignedTo || null,
        createdBy: req.user.id,
        status: status || 'To-Do',
        priority: priority || 'medium',
        dueDate,
      });

      const task = await newTask.save();
      const populatedTask = await Task.findById(task.id)
        .populate('assignedTo', ['name', 'email'])
        .populate('createdBy', ['name', 'email'])
        .populate('project', ['name']);

      res.json(populatedTask);
    } catch (err) {
      console.error(err.message);
      res.status(500).send('Server Error');
    }
  }
);

// @route   PUT api/tasks/:id
// @desc    Update a task
// @access  Private
router.put('/:id', auth, async (req, res) => {
  const { title, description, assignedTo, status, priority, dueDate } = req.body;

  try {
    let task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json({ msg: 'Task not found' });
    }

    // Check if user is part of the project
    const project = await Project.findById(task.project);
    const isOwner = project.owner.toString() === req.user.id;
    const isTeamMember = project.team.some(member => member.user.toString() === req.user.id);

    if (!isOwner && !isTeamMember) {
      return res.status(401).json({ msg: 'Not authorized' });
    }

    // Build update object
    const updateFields = {};
    if (title) updateFields.title = title;
    if (description !== undefined) updateFields.description = description;
    if (assignedTo !== undefined) updateFields.assignedTo = assignedTo;
    if (status) updateFields.status = status;
    if (priority) updateFields.priority = priority;
    if (dueDate !== undefined) updateFields.dueDate = dueDate;
    updateFields.updatedAt = Date.now();

    task = await Task.findByIdAndUpdate(
      req.params.id,
      { $set: updateFields },
      { new: true }
    )
      .populate('assignedTo', ['name', 'email'])
      .populate('createdBy', ['name', 'email'])
      .populate('project', ['name']);

    res.json(task);
  } catch (err) {
    console.error(err.message);
    if (err.kind === 'ObjectId') {
      return res.status(404).json({ msg: 'Task not found' });
    }
    res.status(500).send('Server Error');
  }
});

// @route   DELETE api/tasks/:id
// @desc    Delete a task
// @access  Private (Project Owner - Manager only)
router.delete('/:id', auth, async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json({ msg: 'Task not found' });
    }

    // Get user to check role
    const User = require('../models/User');
    const user = await User.findById(req.user.id);

    // Members and admins cannot delete tasks
    if (user.role === 'member' || user.role === 'admin') {
      return res.status(403).json({ msg: 'Only project managers can delete tasks.' });
    }

    // Check if user is the project owner (manager)
    const project = await Project.findById(task.project);
    const isOwner = project.owner.toString() === req.user.id;

    if (!isOwner) {
      return res.status(401).json({ msg: 'Not authorized. Only project owner can delete tasks.' });
    }

    await Task.findByIdAndDelete(req.params.id);

    res.json({ msg: 'Task removed' });
  } catch (err) {
    console.error(err.message);
    if (err.kind === 'ObjectId') {
      return res.status(404).json({ msg: 'Task not found' });
    }
    res.status(500).send('Server Error');
  }
});

// @route   GET api/tasks/user/mytasks
// @desc    Get all tasks assigned to logged in user
// @access  Private
router.get('/user/mytasks', auth, async (req, res) => {
  try {
    const tasks = await Task.find({ assignedTo: req.user.id })
      .populate('assignedTo', ['name', 'email'])
      .populate('createdBy', ['name', 'email'])
      .populate('project', ['name'])
      .sort({ createdAt: -1 });

    res.json(tasks);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

module.exports = router;
