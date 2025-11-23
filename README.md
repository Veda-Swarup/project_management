# ProjectHub - MERN Stack Project Management Application

A full-featured project management web application built with the MERN stack (MongoDB, Express.js, React.js, Node.js). This application includes user authentication, role-based access control, project and task management, team collaboration, and analytics dashboards.

## 🚀 Features

### Authentication & Authorization
- ✅ User registration and login with JWT authentication
- ✅ Secure password hashing using bcrypt
- ✅ Protected routes and middleware
- ✅ Role-based access control (Admin, Manager, Member)

### Project Management
- ✅ Create, read, update, and delete projects
- ✅ Project ownership and team management
- ✅ Project status tracking (Active, Completed, On-Hold, Cancelled)
- ✅ Project analytics and metrics

### Task Management
- ✅ Create, read, update, and delete tasks
- ✅ Assign tasks to team members
- ✅ Task status tracking (To-Do, In-Progress, Done)
- ✅ Task priority levels (Low, Medium, High)
- ✅ Due date tracking
- ✅ Kanban-style task board

### Dashboard & Analytics
- ✅ Project overview and statistics
- ✅ Task analytics by status and priority
- ✅ Personal task dashboard
- ✅ Recent activity tracking

### UI/UX
- ✅ Modern, responsive design with Tailwind CSS
- ✅ Intuitive navigation and user interface
- ✅ Real-time task status updates
- ✅ Interactive modals and forms

## 📁 Project Structure

```
project_management_app/
├── server/                 # Backend (Node.js + Express)
│   ├── config/
│   │   └── db.js          # MongoDB connection
│   ├── middleware/
│   │   └── auth.js        # JWT authentication middleware
│   ├── models/
│   │   ├── User.js        # User model
│   │   ├── Project.js     # Project model
│   │   └── Task.js        # Task model
│   ├── routes/
│   │   ├── auth.js        # Authentication routes
│   │   ├── projects.js    # Project routes
│   │   └── tasks.js       # Task routes
│   ├── .env               # Environment variables
│   ├── server.js          # Server entry point
│   ├── seed.js            # Database seeding script
│   └── package.json
│
├── client/                # Frontend (React)
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.js
│   │   │   ├── ProjectCard.js
│   │   │   ├── TaskCard.js
│   │   │   └── ProtectedRoute.js
│   │   ├── context/
│   │   │   └── AuthContext.js
│   │   ├── pages/
│   │   │   ├── Login.js
│   │   │   ├── Register.js
│   │   │   ├── Dashboard.js
│   │   │   ├── Projects.js
│   │   │   ├── ProjectDetails.js
│   │   │   └── MyTasks.js
│   │   ├── utils/
│   │   │   └── api.js
│   │   ├── App.js
│   │   ├── index.js
│   │   └── index.css
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   └── package.json
│
└── README.md
```

## 🛠️ Tech Stack

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web application framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB ODM
- **JWT** - JSON Web Tokens for authentication
- **bcryptjs** - Password hashing
- **express-validator** - Input validation

### Frontend
- **React.js** - UI library
- **React Router DOM** - Client-side routing
- **Axios** - HTTP client
- **Tailwind CSS** - Utility-first CSS framework
- **Context API** - State management

## 📋 Prerequisites

Before running this application, make sure you have the following installed:

- **Node.js** (v14 or higher) - [Download](https://nodejs.org/)
- **MongoDB** (v4.4 or higher) - [Download](https://www.mongodb.com/try/download/community)
- **npm** or **yarn** package manager

## ⚙️ Installation & Setup

### 1. Clone the Repository

```bash
git clone <repository-url>
cd project_management_app
```

### 2. Backend Setup

```bash
# Navigate to server directory
cd server

# Install dependencies
npm install

# Create .env file (already provided with default values)
# Update the following variables if needed:
# PORT=5000
# MONGO_URI=mongodb://localhost:27017/projectmgmt
# JWT_SECRET=secrettoken123

# Start MongoDB (if not already running)
# On macOS with Homebrew:
brew services start mongodb-community

# On Windows:
# Run MongoDB from the installation directory

# On Linux:
sudo systemctl start mongod
```

### 3. Frontend Setup

```bash
# Open a new terminal and navigate to client directory
cd client

# Install dependencies
npm install
```

## 🚀 Running the Application

### Start the Backend Server

```bash
# From the server directory
cd server

# Development mode (with nodemon)
npm run dev

# Production mode
npm start

# Server will run on http://localhost:5000
```

### Start the Frontend

```bash
# From the client directory (in a new terminal)
cd client

# Start React development server
npm start

# Application will open on http://localhost:3000
```

## 🌱 Seed Database with Sample Data

To populate the database with sample users, projects, and tasks:

```bash
# From the server directory
cd server

# Run the seed script
npm run seed
```

### Sample User Credentials

After seeding, you can login with these credentials:

| Email | Password | Role |
|-------|----------|------|
| admin@example.com | password123 | Admin |
| manager@example.com | password123 | Manager |
| member@example.com | password123 | Member |
| alice@example.com | password123 | Member |
| charlie@example.com | password123 | Member |

## 📡 API Endpoints

### Authentication Routes

```
POST   /api/auth/register    - Register a new user
POST   /api/auth/login       - Login user
GET    /api/auth/user        - Get logged in user (Protected)
```

### Project Routes

```
GET    /api/projects              - Get all projects (Protected)
GET    /api/projects/:id          - Get project by ID (Protected)
POST   /api/projects              - Create a project (Protected)
PUT    /api/projects/:id          - Update a project (Protected)
DELETE /api/projects/:id          - Delete a project (Protected)
GET    /api/projects/:id/analytics - Get project analytics (Protected)
```

### Task Routes

```
GET    /api/tasks/project/:projectId  - Get all tasks for a project (Protected)
GET    /api/tasks/:id                 - Get task by ID (Protected)
POST   /api/tasks                     - Create a task (Protected)
PUT    /api/tasks/:id                 - Update a task (Protected)
DELETE /api/tasks/:id                 - Delete a task (Protected)
GET    /api/tasks/user/mytasks        - Get tasks assigned to user (Protected)
```

## 📮 Postman Collection

### Import to Postman

1. Open Postman
2. Click on **Import** button
3. Select **Raw Text** tab
4. Copy and paste the JSON below
5. Click **Continue** and then **Import**

### Postman Collection JSON

```json
{
  "info": {
    "name": "ProjectHub API",
    "description": "Project Management Application API",
    "schema": "https://schema.getpostman.com/json/collection/v2.1.0/collection.json"
  },
  "variable": [
    {
      "key": "baseUrl",
      "value": "http://localhost:5000/api",
      "type": "string"
    },
    {
      "key": "token",
      "value": "",
      "type": "string"
    }
  ],
  "item": [
    {
      "name": "Auth",
      "item": [
        {
          "name": "Register User",
          "request": {
            "method": "POST",
            "header": [{"key": "Content-Type", "value": "application/json"}],
            "body": {
              "mode": "raw",
              "raw": "{\n  \"name\": \"Test User\",\n  \"email\": \"test@example.com\",\n  \"password\": \"password123\",\n  \"role\": \"member\"\n}"
            },
            "url": {
              "raw": "{{baseUrl}}/auth/register",
              "host": ["{{baseUrl}}"],
              "path": ["auth", "register"]
            }
          }
        },
        {
          "name": "Login User",
          "event": [
            {
              "listen": "test",
              "script": {
                "exec": ["const jsonData = pm.response.json();", "pm.collectionVariables.set(\"token\", jsonData.token);"]
              }
            }
          ],
          "request": {
            "method": "POST",
            "header": [{"key": "Content-Type", "value": "application/json"}],
            "body": {
              "mode": "raw",
              "raw": "{\n  \"email\": \"admin@example.com\",\n  \"password\": \"password123\"\n}"
            },
            "url": {
              "raw": "{{baseUrl}}/auth/login",
              "host": ["{{baseUrl}}"],
              "path": ["auth", "login"]
            }
          }
        },
        {
          "name": "Get Current User",
          "request": {
            "method": "GET",
            "header": [{"key": "x-auth-token", "value": "{{token}}"}],
            "url": {
              "raw": "{{baseUrl}}/auth/user",
              "host": ["{{baseUrl}}"],
              "path": ["auth", "user"]
            }
          }
        }
      ]
    },
    {
      "name": "Projects",
      "item": [
        {
          "name": "Get All Projects",
          "request": {
            "method": "GET",
            "header": [{"key": "x-auth-token", "value": "{{token}}"}],
            "url": {
              "raw": "{{baseUrl}}/projects",
              "host": ["{{baseUrl}}"],
              "path": ["projects"]
            }
          }
        },
        {
          "name": "Get Project by ID",
          "request": {
            "method": "GET",
            "header": [{"key": "x-auth-token", "value": "{{token}}"}],
            "url": {
              "raw": "{{baseUrl}}/projects/:id",
              "host": ["{{baseUrl}}"],
              "path": ["projects", ":id"],
              "variable": [{"key": "id", "value": ""}]
            }
          }
        },
        {
          "name": "Create Project",
          "request": {
            "method": "POST",
            "header": [
              {"key": "Content-Type", "value": "application/json"},
              {"key": "x-auth-token", "value": "{{token}}"}
            ],
            "body": {
              "mode": "raw",
              "raw": "{\n  \"name\": \"New Project\",\n  \"description\": \"Project description\",\n  \"status\": \"active\",\n  \"startDate\": \"2025-01-01\",\n  \"endDate\": \"2025-06-30\"\n}"
            },
            "url": {
              "raw": "{{baseUrl}}/projects",
              "host": ["{{baseUrl}}"],
              "path": ["projects"]
            }
          }
        },
        {
          "name": "Update Project",
          "request": {
            "method": "PUT",
            "header": [
              {"key": "Content-Type", "value": "application/json"},
              {"key": "x-auth-token", "value": "{{token}}"}
            ],
            "body": {
              "mode": "raw",
              "raw": "{\n  \"name\": \"Updated Project Name\",\n  \"status\": \"completed\"\n}"
            },
            "url": {
              "raw": "{{baseUrl}}/projects/:id",
              "host": ["{{baseUrl}}"],
              "path": ["projects", ":id"],
              "variable": [{"key": "id", "value": ""}]
            }
          }
        },
        {
          "name": "Delete Project",
          "request": {
            "method": "DELETE",
            "header": [{"key": "x-auth-token", "value": "{{token}}"}],
            "url": {
              "raw": "{{baseUrl}}/projects/:id",
              "host": ["{{baseUrl}}"],
              "path": ["projects", ":id"],
              "variable": [{"key": "id", "value": ""}]
            }
          }
        },
        {
          "name": "Get Project Analytics",
          "request": {
            "method": "GET",
            "header": [{"key": "x-auth-token", "value": "{{token}}"}],
            "url": {
              "raw": "{{baseUrl}}/projects/:id/analytics",
              "host": ["{{baseUrl}}"],
              "path": ["projects", ":id", "analytics"],
              "variable": [{"key": "id", "value": ""}]
            }
          }
        }
      ]
    },
    {
      "name": "Tasks",
      "item": [
        {
          "name": "Get Project Tasks",
          "request": {
            "method": "GET",
            "header": [{"key": "x-auth-token", "value": "{{token}}"}],
            "url": {
              "raw": "{{baseUrl}}/tasks/project/:projectId",
              "host": ["{{baseUrl}}"],
              "path": ["tasks", "project", ":projectId"],
              "variable": [{"key": "projectId", "value": ""}]
            }
          }
        },
        {
          "name": "Get Task by ID",
          "request": {
            "method": "GET",
            "header": [{"key": "x-auth-token", "value": "{{token}}"}],
            "url": {
              "raw": "{{baseUrl}}/tasks/:id",
              "host": ["{{baseUrl}}"],
              "path": ["tasks", ":id"],
              "variable": [{"key": "id", "value": ""}]
            }
          }
        },
        {
          "name": "Create Task",
          "request": {
            "method": "POST",
            "header": [
              {"key": "Content-Type", "value": "application/json"},
              {"key": "x-auth-token", "value": "{{token}}"}
            ],
            "body": {
              "mode": "raw",
              "raw": "{\n  \"title\": \"New Task\",\n  \"description\": \"Task description\",\n  \"project\": \"PROJECT_ID_HERE\",\n  \"assignedTo\": \"USER_ID_HERE\",\n  \"status\": \"To-Do\",\n  \"priority\": \"medium\",\n  \"dueDate\": \"2025-02-01\"\n}"
            },
            "url": {
              "raw": "{{baseUrl}}/tasks",
              "host": ["{{baseUrl}}"],
              "path": ["tasks"]
            }
          }
        },
        {
          "name": "Update Task",
          "request": {
            "method": "PUT",
            "header": [
              {"key": "Content-Type", "value": "application/json"},
              {"key": "x-auth-token", "value": "{{token}}"}
            ],
            "body": {
              "mode": "raw",
              "raw": "{\n  \"status\": \"In-Progress\",\n  \"priority\": \"high\"\n}"
            },
            "url": {
              "raw": "{{baseUrl}}/tasks/:id",
              "host": ["{{baseUrl}}"],
              "path": ["tasks", ":id"],
              "variable": [{"key": "id", "value": ""}]
            }
          }
        },
        {
          "name": "Delete Task",
          "request": {
            "method": "DELETE",
            "header": [{"key": "x-auth-token", "value": "{{token}}"}],
            "url": {
              "raw": "{{baseUrl}}/tasks/:id",
              "host": ["{{baseUrl}}"],
              "path": ["tasks", ":id"],
              "variable": [{"key": "id", "value": ""}]
            }
          }
        },
        {
          "name": "Get My Tasks",
          "request": {
            "method": "GET",
            "header": [{"key": "x-auth-token", "value": "{{token}}"}],
            "url": {
              "raw": "{{baseUrl}}/tasks/user/mytasks",
              "host": ["{{baseUrl}}"],
              "path": ["tasks", "user", "mytasks"]
            }
          }
        }
      ]
    }
  ]
}
```

### How to Use Postman Collection

1. **Login First**: Use the "Login User" endpoint to get a JWT token (it will auto-save to the `token` variable)
2. **Protected Routes**: All other endpoints require the token, which is automatically added via the `{{token}}` variable
3. **Replace IDs**: Replace `:id` or `PROJECT_ID_HERE` with actual MongoDB ObjectIDs from your database

## 🔐 Environment Variables

### Server (.env)

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/projectmgmt
JWT_SECRET=secrettoken123
```

**Note**: In production, use a strong, random JWT_SECRET and secure MongoDB connection string.

## 🎨 Key Features Walkthrough

### 1. User Registration & Authentication
- Users can register with name, email, password, and role
- Passwords are hashed using bcrypt before storing
- JWT tokens are issued upon successful login
- Tokens expire after 7 days

### 2. Project Management
- Admins and Managers can create projects
- Project owners can add team members
- Each project has a status, timeline, and team
- Projects show analytics (task counts, completion rates)

### 3. Task Management
- Create tasks within projects
- Assign tasks to team members
- Drag-and-drop style status updates
- Track task priority and due dates
- Filter tasks by status

### 4. Role-Based Access
- **Admin**: Full access to all features
- **Manager**: Can create projects and manage teams
- **Member**: Can view projects and manage assigned tasks

## 🐛 Troubleshooting

### MongoDB Connection Issues
```bash
# Check if MongoDB is running
# On macOS:
brew services list

# On Linux:
sudo systemctl status mongod

# On Windows:
# Check Services app for MongoDB service
```

### Port Already in Use
```bash
# Kill process on port 5000 (macOS/Linux)
lsof -ti:5000 | xargs kill -9

# Kill process on port 3000 (macOS/Linux)
lsof -ti:3000 | xargs kill -9
```

### Module Not Found Errors
```bash
# Delete node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 👨‍💻 Author

Built with ❤️ using the MERN stack

## 🙏 Acknowledgments

- MongoDB for the database
- Express.js for the backend framework
- React.js for the frontend library
- Node.js for the runtime environment
- Tailwind CSS for styling
