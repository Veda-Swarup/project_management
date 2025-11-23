const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const dotenv = require('dotenv');
const User = require('./models/User');
const Project = require('./models/Project');
const Task = require('./models/Task');

dotenv.config();

const seedData = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log('MongoDB Connected...');

    // Clear existing data
    await User.deleteMany();
    await Project.deleteMany();
    await Task.deleteMany();

    // Create Users
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash('password123', salt);

    const users = await User.insertMany([
      {
        name: 'John Admin',
        email: 'admin@example.com',
        password: hashedPassword,
        role: 'admin',
      },
      {
        name: 'Jane Manager',
        email: 'manager@example.com',
        password: hashedPassword,
        role: 'manager',
      },
      {
        name: 'Bob Member',
        email: 'member@example.com',
        password: hashedPassword,
        role: 'member',
      },
      {
        name: 'Alice Developer',
        email: 'alice@example.com',
        password: hashedPassword,
        role: 'member',
      },
      {
        name: 'Charlie Designer',
        email: 'charlie@example.com',
        password: hashedPassword,
        role: 'member',
      },
    ]);

    console.log('Users created');

    // Create Projects
    const projects = await Project.insertMany([
      {
        name: 'E-Commerce Platform',
        description: 'Build a full-featured e-commerce platform with React and Node.js',
        owner: users[0]._id,
        team: [
          { user: users[1]._id, role: 'manager' },
          { user: users[2]._id, role: 'member' },
          { user: users[3]._id, role: 'member' },
        ],
        status: 'active',
        startDate: new Date('2025-01-01'),
        endDate: new Date('2025-06-30'),
      },
      {
        name: 'Mobile App Development',
        description: 'Create a cross-platform mobile application using React Native',
        owner: users[1]._id,
        team: [
          { user: users[0]._id, role: 'admin' },
          { user: users[3]._id, role: 'member' },
          { user: users[4]._id, role: 'member' },
        ],
        status: 'active',
        startDate: new Date('2025-02-01'),
        endDate: new Date('2025-08-31'),
      },
      {
        name: 'Company Website Redesign',
        description: 'Redesign the company website with modern UI/UX',
        owner: users[0]._id,
        team: [
          { user: users[4]._id, role: 'member' },
          { user: users[2]._id, role: 'member' },
        ],
        status: 'completed',
        startDate: new Date('2024-10-01'),
        endDate: new Date('2024-12-31'),
      },
    ]);

    console.log('Projects created');

    // Create Tasks
    await Task.insertMany([
      // E-Commerce Platform Tasks
      {
        title: 'Setup project structure',
        description: 'Initialize React and Node.js project with proper folder structure',
        project: projects[0]._id,
        assignedTo: users[3]._id,
        createdBy: users[0]._id,
        status: 'Done',
        priority: 'high',
        dueDate: new Date('2025-01-15'),
      },
      {
        title: 'Design database schema',
        description: 'Create MongoDB schema for products, users, and orders',
        project: projects[0]._id,
        assignedTo: users[2]._id,
        createdBy: users[0]._id,
        status: 'Done',
        priority: 'high',
        dueDate: new Date('2025-01-20'),
      },
      {
        title: 'Implement user authentication',
        description: 'Add JWT-based authentication with login and registration',
        project: projects[0]._id,
        assignedTo: users[3]._id,
        createdBy: users[1]._id,
        status: 'In-Progress',
        priority: 'high',
        dueDate: new Date('2025-02-01'),
      },
      {
        title: 'Create product catalog',
        description: 'Build product listing and detail pages',
        project: projects[0]._id,
        assignedTo: users[2]._id,
        createdBy: users[1]._id,
        status: 'In-Progress',
        priority: 'medium',
        dueDate: new Date('2025-02-15'),
      },
      {
        title: 'Implement shopping cart',
        description: 'Add cart functionality with add/remove/update features',
        project: projects[0]._id,
        assignedTo: users[3]._id,
        createdBy: users[0]._id,
        status: 'To-Do',
        priority: 'high',
        dueDate: new Date('2025-03-01'),
      },
      {
        title: 'Payment gateway integration',
        description: 'Integrate Stripe payment processing',
        project: projects[0]._id,
        assignedTo: users[2]._id,
        createdBy: users[0]._id,
        status: 'To-Do',
        priority: 'high',
        dueDate: new Date('2025-03-15'),
      },

      // Mobile App Tasks
      {
        title: 'Setup React Native environment',
        description: 'Install and configure React Native development environment',
        project: projects[1]._id,
        assignedTo: users[3]._id,
        createdBy: users[1]._id,
        status: 'Done',
        priority: 'high',
        dueDate: new Date('2025-02-05'),
      },
      {
        title: 'Design app UI mockups',
        description: 'Create wireframes and UI designs in Figma',
        project: projects[1]._id,
        assignedTo: users[4]._id,
        createdBy: users[1]._id,
        status: 'Done',
        priority: 'medium',
        dueDate: new Date('2025-02-10'),
      },
      {
        title: 'Implement navigation',
        description: 'Setup React Navigation with bottom tabs and stack navigation',
        project: projects[1]._id,
        assignedTo: users[3]._id,
        createdBy: users[1]._id,
        status: 'In-Progress',
        priority: 'medium',
        dueDate: new Date('2025-02-20'),
      },
      {
        title: 'Build user profile screen',
        description: 'Create profile screen with edit functionality',
        project: projects[1]._id,
        assignedTo: users[3]._id,
        createdBy: users[0]._id,
        status: 'To-Do',
        priority: 'low',
        dueDate: new Date('2025-03-05'),
      },

      // Website Redesign Tasks
      {
        title: 'Research competitor websites',
        description: 'Analyze competitor websites for design inspiration',
        project: projects[2]._id,
        assignedTo: users[4]._id,
        createdBy: users[0]._id,
        status: 'Done',
        priority: 'medium',
        dueDate: new Date('2024-10-15'),
      },
      {
        title: 'Create new design system',
        description: 'Establish color palette, typography, and component library',
        project: projects[2]._id,
        assignedTo: users[4]._id,
        createdBy: users[0]._id,
        status: 'Done',
        priority: 'high',
        dueDate: new Date('2024-11-01'),
      },
      {
        title: 'Develop homepage',
        description: 'Build responsive homepage with new design',
        project: projects[2]._id,
        assignedTo: users[2]._id,
        createdBy: users[0]._id,
        status: 'Done',
        priority: 'high',
        dueDate: new Date('2024-11-30'),
      },
      {
        title: 'SEO optimization',
        description: 'Optimize website for search engines',
        project: projects[2]._id,
        assignedTo: users[2]._id,
        createdBy: users[0]._id,
        status: 'Done',
        priority: 'medium',
        dueDate: new Date('2024-12-15'),
      },
    ]);

    console.log('Tasks created');
    console.log('\n=== Sample Login Credentials ===');
    console.log('Admin: admin@example.com / password123');
    console.log('Manager: manager@example.com / password123');
    console.log('Member: member@example.com / password123');
    console.log('Developer: alice@example.com / password123');
    console.log('Designer: charlie@example.com / password123');
    console.log('===============================\n');

    process.exit();
  } catch (err) {
    console.error(err.message);
    process.exit(1);
  }
};

seedData();
