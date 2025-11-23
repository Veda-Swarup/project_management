import React, { useState, useEffect } from 'react';
import api from '../utils/api';
import Navbar from '../components/Navbar';
import TaskCard from '../components/TaskCard';

const MyTasks = () => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    loadTasks();
  }, []);

  const loadTasks = async () => {
    try {
      const res = await api.get('/tasks/user/mytasks');
      setTasks(res.data);
      setLoading(false);
    } catch (err) {
      console.error(err);
      setLoading(false);
    }
  };

  const handleStatusChange = async (taskId, newStatus) => {
    try {
      await api.put(`/tasks/${taskId}`, { status: newStatus });
      loadTasks();
    } catch (err) {
      console.error(err);
      alert('Failed to update task status');
    }
  };

  const getFilteredTasks = () => {
    if (filter === 'all') return tasks;
    return tasks.filter((task) => task.status === filter);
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

  const filteredTasks = getFilteredTasks();

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800">My Tasks</h1>
          <p className="text-gray-600 mt-2">Tasks assigned to you</p>
        </div>

        {/* Filter Buttons */}
        <div className="flex space-x-2 mb-6">
          <button
            onClick={() => setFilter('all')}
            className={`btn ${filter === 'all' ? 'btn-primary' : 'btn-secondary'}`}
          >
            All ({tasks.length})
          </button>
          <button
            onClick={() => setFilter('To-Do')}
            className={`btn ${filter === 'To-Do' ? 'btn-primary' : 'btn-secondary'}`}
          >
            To-Do ({tasks.filter((t) => t.status === 'To-Do').length})
          </button>
          <button
            onClick={() => setFilter('In-Progress')}
            className={`btn ${filter === 'In-Progress' ? 'btn-primary' : 'btn-secondary'}`}
          >
            In-Progress ({tasks.filter((t) => t.status === 'In-Progress').length})
          </button>
          <button
            onClick={() => setFilter('Done')}
            className={`btn ${filter === 'Done' ? 'btn-primary' : 'btn-secondary'}`}
          >
            Done ({tasks.filter((t) => t.status === 'Done').length})
          </button>
        </div>

        {filteredTasks.length === 0 ? (
          <div className="card text-center py-12">
            <p className="text-gray-500">
              {filter === 'all' ? 'No tasks assigned to you yet.' : `No ${filter} tasks.`}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredTasks.map((task) => (
              <TaskCard key={task._id} task={task} onStatusChange={handleStatusChange} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default MyTasks;
