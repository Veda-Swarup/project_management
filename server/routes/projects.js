const express = require('express');
const router = express.Router();
const { check, validationResult } = require('express-validator');
const auth = require('../middleware/auth');
const Project = require('../models/Project');
const User = require('../models/User');

// @route   GET api/projects
// @desc    Get all projects for logged in user
// @access  Private
router.get('/', auth, async (req, res) => {
  try {
    const projects = await Project.find({
      $or: [
        { owner: req.user.id },
        { 'team.user': req.user.id }
      ]
    })
      .populate('owner', ['name', 'email'])
      .populate('team.user', ['name', 'email'])
      .sort({ createdAt: -1 });
    res.json(projects);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// @route   GET api/projects/:id
// @desc    Get project by ID
// @access  Private
router.get('/:id', auth, async (req, res) => {
  try {
    const project = await Project.findById(req.params.id)
      .populate('owner', ['name', 'email'])
      .populate('team.user', ['name', 'email', 'role']);

    if (!project) {
      return res.status(404).json({ msg: 'Project not found' });
    }

    // Check if user is part of the project
    const isOwner = project.owner._id.toString() === req.user.id;
    const isTeamMember = project.team.some(member => member.user._id.toString() === req.user.id);

    if (!isOwner && !isTeamMember) {
      return res.status(401).json({ msg: 'Not authorized' });
    }

    res.json(project);
  } catch (err) {
    console.error(err.message);
    if (err.kind === 'ObjectId') {
      return res.status(404).json({ msg: 'Project not found' });
    }
    res.status(500).send('Server Error');
  }
});

// @route   POST api/projects
// @desc    Create a project
// @access  Private
router.post(
  '/',
  [auth, [check('name', 'Name is required').not().isEmpty()]],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { name, description, team, status, startDate, endDate } = req.body;

    try {
      const newProject = new Project({
        name,
        description,
        owner: req.user.id,
        team: team || [],
        status: status || 'active',
        startDate,
        endDate,
      });

      const project = await newProject.save();
      const populatedProject = await Project.findById(project.id)
        .populate('owner', ['name', 'email'])
        .populate('team.user', ['name', 'email']);

      res.json(populatedProject);
    } catch (err) {
      console.error(err.message);
      res.status(500).send('Server Error');
    }
  }
);

// @route   PUT api/projects/:id
// @desc    Update a project
// @access  Private
router.put('/:id', auth, async (req, res) => {
  const { name, description, team, status, startDate, endDate } = req.body;

  try {
    let project = await Project.findById(req.params.id);

    if (!project) {
      return res.status(404).json({ msg: 'Project not found' });
    }

    // Check if user is the owner
    if (project.owner.toString() !== req.user.id) {
      return res.status(401).json({ msg: 'Not authorized' });
    }

    // Build update object
    const updateFields = {};
    if (name) updateFields.name = name;
    if (description !== undefined) updateFields.description = description;
    if (team) updateFields.team = team;
    if (status) updateFields.status = status;
    if (startDate) updateFields.startDate = startDate;
    if (endDate) updateFields.endDate = endDate;

    project = await Project.findByIdAndUpdate(
      req.params.id,
      { $set: updateFields },
      { new: true }
    )
      .populate('owner', ['name', 'email'])
      .populate('team.user', ['name', 'email']);

    res.json(project);
  } catch (err) {
    console.error(err.message);
    if (err.kind === 'ObjectId') {
      return res.status(404).json({ msg: 'Project not found' });
    }
    res.status(500).send('Server Error');
  }
});

// @route   PUT api/projects/:id/team
// @desc    Add/Remove team members
// @access  Private (Manager only)
router.put('/:id/team', auth, async (req, res) => {
  const { team } = req.body;

  try {
    let project = await Project.findById(req.params.id);

    if (!project) {
      return res.status(404).json({ msg: 'Project not found' });
    }

    // Get user to check role
    const User = require('../models/User');
    const user = await User.findById(req.user.id);

    // Only managers can manage team
    if (user.role !== 'manager') {
      return res.status(403).json({ msg: 'Only managers are allowed to manage team members.' });
    }

    // Update team
    project = await Project.findByIdAndUpdate(
      req.params.id,
      { $set: { team } },
      { new: true }
    )
      .populate('owner', ['name', 'email'])
      .populate('team.user', ['name', 'email']);

    res.json(project);
  } catch (err) {
    console.error(err.message);
    if (err.kind === 'ObjectId') {
      return res.status(404).json({ msg: 'Project not found' });
    }
    res.status(500).send('Server Error');
  }
});

// @route   DELETE api/projects/:id
// @desc    Delete a project
// @access  Private (Owner only - Manager)
router.delete('/:id', auth, async (req, res) => {
  try {
    const project = await Project.findById(req.params.id);

    if (!project) {
      return res.status(404).json({ msg: 'Project not found' });
    }

    // Check if user is the owner
    if (project.owner.toString() !== req.user.id) {
      return res.status(401).json({ msg: 'Not authorized. Only project owner can delete projects.' });
    }

    // Get user to check role
    const User = require('../models/User');
    const user = await User.findById(req.user.id);

    // Only managers can delete projects (admins and members cannot)
    if (user.role !== 'manager') {
      return res.status(403).json({ msg: 'Only managers are allowed to delete projects.' });
    }

    await Project.findByIdAndDelete(req.params.id);

    res.json({ msg: 'Project removed' });
  } catch (err) {
    console.error(err.message);
    if (err.kind === 'ObjectId') {
      return res.status(404).json({ msg: 'Project not found' });
    }
    res.status(500).send('Server Error');
  }
});

// @route   GET api/projects/:id/analytics
// @desc    Get project analytics
// @access  Private
router.get('/:id/analytics', auth, async (req, res) => {
  try {
    const Task = require('../models/Task');
    const project = await Project.findById(req.params.id);

    if (!project) {
      return res.status(404).json({ msg: 'Project not found' });
    }

    // Check if user is part of the project
    const isOwner = project.owner.toString() === req.user.id;
    const isTeamMember = project.team.some(member => member.user.toString() === req.user.id);

    if (!isOwner && !isTeamMember) {
      return res.status(401).json({ msg: 'Not authorized' });
    }

    const tasks = await Task.find({ project: req.params.id });

    const analytics = {
      totalTasks: tasks.length,
      todoTasks: tasks.filter(t => t.status === 'To-Do').length,
      inProgressTasks: tasks.filter(t => t.status === 'In-Progress').length,
      doneTasks: tasks.filter(t => t.status === 'Done').length,
      highPriority: tasks.filter(t => t.priority === 'high').length,
      mediumPriority: tasks.filter(t => t.priority === 'medium').length,
      lowPriority: tasks.filter(t => t.priority === 'low').length,
    };

    res.json(analytics);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

module.exports = router;
