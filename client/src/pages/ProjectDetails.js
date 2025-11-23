import React, { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../utils/api';
import Navbar from '../components/Navbar';
import TaskCard from '../components/TaskCard';
import { AuthContext } from '../context/AuthContext';

const ProjectDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);
  const [project, setProject] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showTaskModal, setShowTaskModal] = useState(false);
  const [showTeamModal, setShowTeamModal] = useState(false);
  const [users, setUsers] = useState([]);
  const [selectedMembers, setSelectedMembers] = useState([]);
  const [newTask, setNewTask] = useState({
    title: '',
    description: '',
    assignedTo: '',
    priority: 'medium',
    dueDate: '',
  });

  useEffect(() => {
    loadProjectData();
    loadUsers();
  }, [id]);

  const loadUsers = async () => {
    try {
      const res = await api.get('/users');
      setUsers(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const loadProjectData = async () => {
    try {
      const [projectRes, tasksRes, analyticsRes] = await Promise.all([
        api.get(`/projects/${id}`),
        api.get(`/tasks/project/${id}`),
        api.get(`/projects/${id}/analytics`),
      ]);

      setProject(projectRes.data);
      setTasks(tasksRes.data);
      setAnalytics(analyticsRes.data);
      setLoading(false);
    } catch (err) {
      console.error(err);
      setLoading(false);
    }
  };

  const handleCreateTask = async (e) => {
    e.preventDefault();
    try {
      await api.post('/tasks', {
        ...newTask,
        project: id,
      });
      setShowTaskModal(false);
      setNewTask({
        title: '',
        description: '',
        assignedTo: '',
        priority: 'medium',
        dueDate: '',
      });
      loadProjectData();
    } catch (err) {
      console.error(err);
      alert('Failed to create task');
    }
  };

  const handleStatusChange = async (taskId, newStatus) => {
    try {
      await api.put(`/tasks/${taskId}`, { status: newStatus });
      loadProjectData();
    } catch (err) {
      console.error(err);
      alert('Failed to update task status');
    }
  };

  const handleDeleteTask = async (taskId) => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      try {
        await api.delete(`/tasks/${taskId}`);
        loadProjectData();
      } catch (err) {
        console.error(err);
        const errorMsg = err.response?.data?.msg || 'Failed to delete task';
        alert(errorMsg);
      }
    }
  };

  const handleDeleteProject = async () => {
    if (window.confirm('Are you sure you want to delete this project? This will delete all associated tasks.')) {
      try {
        await api.delete(`/projects/${id}`);
        navigate('/projects');
      } catch (err) {
        console.error(err);
        const errorMsg = err.response?.data?.msg || 'Failed to delete project';
        alert(errorMsg);
      }
    }
  };

  const handleOpenTeamModal = () => {
    // Pre-select current team members
    const currentTeamIds = project.team.map(member => member.user._id);
    setSelectedMembers(currentTeamIds);
    setShowTeamModal(true);
  };

  const handleMemberToggle = (userId) => {
    setSelectedMembers(prev => {
      if (prev.includes(userId)) {
        return prev.filter(id => id !== userId);
      } else {
        return [...prev, userId];
      }
    });
  };

  const handleUpdateTeam = async (e) => {
    e.preventDefault();
    try {
      const teamArray = selectedMembers.map(userId => ({ user: userId }));
      await api.put(`/projects/${id}/team`, { team: teamArray });
      setShowTeamModal(false);
      loadProjectData();
    } catch (err) {
      console.error(err);
      const errorMsg = err.response?.data?.msg || 'Failed to update team members';
      alert(errorMsg);
    }
  };

  if (loading) {
    return (
      <>
        <Navbar />
        <div className="flex items-center justify-center h-screen">
          <div className="text-xl">Loading...</div>
        </div>
      </>
    );
  }

  if (!project) {
    return (
      <>
        <Navbar />
        <div className="container mx-auto px-4 py-8">
          <div className="card text-center py-12">
            <p className="text-gray-500">Project not found</p>
          </div>
        </div>
      </>
    );
  }

  const todoTasks = tasks.filter((t) => t.status === 'To-Do');
  const inProgressTasks = tasks.filter((t) => t.status === 'In-Progress');
  const doneTasks = tasks.filter((t) => t.status === 'Done');

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="container mx-auto px-4 py-8">
        {/* Project Header */}
        <div className="card mb-8">
          <div className="flex justify-between items-start mb-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-800">{project.name}</h1>
              <p className="text-gray-600 mt-2">{project.description}</p>
            </div>
            <div className="flex space-x-2">
              <button
                onClick={() => navigate('/projects')}
                className="btn btn-secondary"
              >
                Back
              </button>
              {user?.role === 'manager' && (
                <>
                  <button
                    onClick={handleOpenTeamModal}
                    className="btn btn-primary"
                  >
                    Manage Team
                  </button>
                  {project.owner._id === user?.id && (
                    <button
                      onClick={handleDeleteProject}
                      className="btn btn-danger"
                    >
                      Delete Project
                    </button>
                  )}
                </>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
            <div>
              <p className="text-sm text-gray-500">Project Owner</p>
              <p className="font-semibold text-gray-800 mt-1">{project.owner.name}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500">Status</p>
              <span
                className={`badge mt-1 ${
                  project.status === 'active'
                    ? 'badge-success'
                    : project.status === 'completed'
                    ? 'badge-info'
                    : 'badge-warning'
                }`}
              >
                {project.status}
              </span>
            </div>
            <div>
              <p className="text-sm text-gray-500">Team Members</p>
              <p className="font-semibold text-gray-800 mt-1">{project.team.length} members</p>
            </div>
          </div>

          {/* Team Members List */}
          {project.team.length > 0 && (
            <div className="mt-6">
              <p className="text-sm font-semibold text-gray-700 mb-3">Team:</p>
              <div className="flex flex-wrap gap-2">
                {project.team.map((member) => (
                  <div
                    key={member.user._id}
                    className="inline-flex items-center px-3 py-1.5 bg-blue-50 text-blue-700 rounded-full text-sm"
                  >
                    <svg className="w-4 h-4 mr-1.5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                    </svg>
                    <span className="font-medium">{member.user.name}</span>
                    <span className="ml-1.5 text-blue-500">({member.user.email})</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Analytics */}
        {analytics && (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            <div className="card text-center">
              <p className="text-2xl font-bold text-primary-600">{analytics.totalTasks}</p>
              <p className="text-sm text-gray-500 mt-1">Total Tasks</p>
            </div>
            <div className="card text-center">
              <p className="text-2xl font-bold text-yellow-600">{analytics.todoTasks}</p>
              <p className="text-sm text-gray-500 mt-1">To-Do</p>
            </div>
            <div className="card text-center">
              <p className="text-2xl font-bold text-blue-600">{analytics.inProgressTasks}</p>
              <p className="text-sm text-gray-500 mt-1">In Progress</p>
            </div>
            <div className="card text-center">
              <p className="text-2xl font-bold text-green-600">{analytics.doneTasks}</p>
              <p className="text-sm text-gray-500 mt-1">Done</p>
            </div>
          </div>
        )}

        {/* Tasks Section */}
        <div className="mb-4 flex justify-between items-center">
          <h2 className="text-2xl font-bold text-gray-800">Tasks</h2>
          <button
            onClick={() => setShowTaskModal(true)}
            className="btn btn-primary"
          >
            + Create Task
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* To-Do Column */}
          <div>
            <div className="bg-yellow-100 px-4 py-2 rounded-t-lg">
              <h3 className="font-semibold text-gray-800">To-Do ({todoTasks.length})</h3>
            </div>
            <div className="space-y-4 mt-4">
              {todoTasks.map((task) => (
                <TaskCard
                  key={task._id}
                  task={task}
                  onStatusChange={handleStatusChange}
                  onDelete={handleDeleteTask}
                />
              ))}
              {todoTasks.length === 0 && (
                <div className="card text-center text-gray-500">No tasks</div>
              )}
            </div>
          </div>

          {/* In-Progress Column */}
          <div>
            <div className="bg-blue-100 px-4 py-2 rounded-t-lg">
              <h3 className="font-semibold text-gray-800">In-Progress ({inProgressTasks.length})</h3>
            </div>
            <div className="space-y-4 mt-4">
              {inProgressTasks.map((task) => (
                <TaskCard
                  key={task._id}
                  task={task}
                  onStatusChange={handleStatusChange}
                  onDelete={handleDeleteTask}
                />
              ))}
              {inProgressTasks.length === 0 && (
                <div className="card text-center text-gray-500">No tasks</div>
              )}
            </div>
          </div>

          {/* Done Column */}
          <div>
            <div className="bg-green-100 px-4 py-2 rounded-t-lg">
              <h3 className="font-semibold text-gray-800">Done ({doneTasks.length})</h3>
            </div>
            <div className="space-y-4 mt-4">
              {doneTasks.map((task) => (
                <TaskCard
                  key={task._id}
                  task={task}
                  onStatusChange={handleStatusChange}
                  onDelete={handleDeleteTask}
                />
              ))}
              {doneTasks.length === 0 && (
                <div className="card text-center text-gray-500">No tasks</div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Create Task Modal */}
      {showTaskModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-8 max-w-md w-full mx-4">
            <h2 className="text-2xl font-bold mb-6">Create New Task</h2>
            <form onSubmit={handleCreateTask} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Task Title *
                </label>
                <input
                  type="text"
                  required
                  className="input"
                  value={newTask.title}
                  onChange={(e) => setNewTask({ ...newTask, title: e.target.value })}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Description
                </label>
                <textarea
                  className="input"
                  rows="3"
                  value={newTask.description}
                  onChange={(e) => setNewTask({ ...newTask, description: e.target.value })}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Assign To
                </label>
                <select
                  className="input"
                  value={newTask.assignedTo}
                  onChange={(e) => setNewTask({ ...newTask, assignedTo: e.target.value })}
                >
                  <option value="">Unassigned</option>
                  {project.team.map((member) => (
                    <option key={member.user._id} value={member.user._id}>
                      {member.user.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Priority
                </label>
                <select
                  className="input"
                  value={newTask.priority}
                  onChange={(e) => setNewTask({ ...newTask, priority: e.target.value })}
                >
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Due Date
                </label>
                <input
                  type="date"
                  className="input"
                  value={newTask.dueDate}
                  onChange={(e) => setNewTask({ ...newTask, dueDate: e.target.value })}
                />
              </div>

              <div className="flex space-x-3 pt-4">
                <button type="submit" className="flex-1 btn btn-primary">
                  Create Task
                </button>
                <button
                  type="button"
                  onClick={() => setShowTaskModal(false)}
                  className="flex-1 btn btn-secondary"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Team Management Modal */}
      {showTeamModal && (
        <div className="modal">
          <div className="modal-content max-w-2xl">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-800">Manage Team Members</h2>
              <button
                onClick={() => setShowTeamModal(false)}
                className="text-gray-400 hover:text-gray-600 text-2xl leading-none"
              >
                ×
              </button>
            </div>
            
            <form onSubmit={handleUpdateTeam}>
              <div className="mb-6">
                <div className="flex items-center justify-between mb-3">
                  <label className="text-sm font-semibold text-gray-700">
                    Select Team Members
                  </label>
                  <span className="text-sm text-primary-600 font-medium">
                    {selectedMembers.length} selected
                  </span>
                </div>
                
                <div className="bg-gray-50 rounded-lg border border-gray-200 max-h-80 overflow-y-auto">
                  {users.length === 0 ? (
                    <div className="p-8 text-center text-gray-500">
                      <p>No users available</p>
                    </div>
                  ) : (
                    <div className="divide-y divide-gray-200">
                      {users
                        .filter(u => u._id !== user?.id)
                        .map(u => (
                          <label 
                            key={u._id} 
                            className="flex items-center p-4 hover:bg-gray-100 cursor-pointer transition-colors"
                          >
                            <input
                              type="checkbox"
                              checked={selectedMembers.includes(u._id)}
                              onChange={() => handleMemberToggle(u._id)}
                              className="w-5 h-5 rounded border-gray-300 text-primary-600 focus:ring-2 focus:ring-primary-500 focus:ring-offset-0"
                            />
                            <div className="ml-4 flex-1">
                              <div className="flex items-center justify-between">
                                <div>
                                  <p className="font-semibold text-gray-800">{u.name}</p>
                                  <p className="text-sm text-gray-500">{u.email}</p>
                                </div>
                                <span className={`badge ${
                                  u.role === 'admin' 
                                    ? 'badge-danger' 
                                    : u.role === 'manager' 
                                    ? 'badge-warning' 
                                    : 'badge-info'
                                }`}>
                                  {u.role}
                                </span>
                              </div>
                            </div>
                          </label>
                        ))}
                    </div>
                  )}
                </div>
                
                <p className="text-xs text-gray-500 mt-3 flex items-center">
                  <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                  </svg>
                  Selected members will have access to this project and its tasks
                </p>
              </div>

              <div className="flex justify-end space-x-3 pt-4 border-t border-gray-200">
                <button
                  type="button"
                  onClick={() => setShowTeamModal(false)}
                  className="btn btn-secondary"
                >
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">
                  <svg className="w-4 h-4 mr-2 inline" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  Update Team
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProjectDetails;
