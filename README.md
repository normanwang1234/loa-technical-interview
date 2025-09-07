# TDD Technical Interview Project: AI Content Generator API

## 🚀 Quick Start (Docker Only)

```bash
# Clone and start everything
git clone <repository-url>
cd loa-technical-interview
docker-compose up app frontend
```

**Access:**

- Frontend: http://localhost:3000
- Backend API: http://localhost:3001/api

## Project Overview

This is a full-stack business management application built for technical interviews. It focuses on core full-stack development skills: frontend-backend integration, API development, CRUD operations, and error handling.

## Features

- **Business Data Management** - CRUD operations for business information
- **RESTful API** - Clean backend endpoints with proper error handling
- **React Frontend** - Modern UI with Material-UI components
- **MongoDB Integration** - Persistent data storage with sample data
- **Docker Setup** - Complete containerized development environment

## Tech Stack

- **Backend:** Node.js with Express.js
- **Database:** MongoDB with Mongoose
- **Frontend:** React with Material-UI
- **Testing:** Jest (available but not required for interview)
- **Containerization:** Docker & Docker Compose

## Getting Started

### Option 1: Local Development

1. Install dependencies:

   ```bash
   npm install
   ```

2. Run tests:

   ```bash
   npm test
   ```

3. Start the development server with live reloading:

   ```bash
   npm run dev
   ```

4. For debugging with live reloading:
   ```bash
   npm run dev:debug
   ```

### Option 2: Docker (Recommended for Interviewers)

**🚀 Quick Start - Docker Only (No npm required):**

```bash
# Start everything (Backend + Frontend + Database)
docker-compose up app frontend

# Or start just the backend
docker-compose up app
```

**📋 Docker Commands (No npm required):**

1. **Start Services:**

   ```bash
   # Full stack (Backend + Frontend + MongoDB)
   docker-compose up app frontend

   # Backend only (Backend + MongoDB)
   docker-compose up app

   # Run tests
   docker-compose up test
   ```

2. **Stop Services:**

   ```bash
   docker-compose down
   ```

3. **View Logs:**

   ```bash
   docker-compose logs -f
   ```

4. **Rebuild (if needed):**
   ```bash
   docker-compose build
   ```

**🔧 Alternative: npm scripts (if npm is installed):**

```bash
# Start everything (logs visible automatically)
npm run docker:up

# Stop everything
npm run docker:down

# Reset database for new interview
npm run docker:reset
```

**🌐 Access Points:**

- **Frontend**: http://localhost:3000 (with hot reloading)
- **Backend API**: http://localhost:3001/api
- **Health Check**: http://localhost:3001/health

## Project Structure

```
├── src/                    # Backend API
│   ├── index.js            # Main server file
│   ├── config/
│   │   └── database.js     # MongoDB connection
│   ├── models/
│   │   └── Business.js     # Business data model
│   └── routes/
│       ├── businessRoutes.js # Business CRUD endpoints
│       └── statusRoutes.js   # Health check endpoint
├── frontend/               # React Frontend
│   ├── src/
│   │   ├── components/
│   │   │   └── BusinessManager.js # Main interview component
│   │   └── App.js
│   └── package.json
├── mongo-init/             # Database initialization
│   └── init-db.js
├── docker-compose.yml      # Docker services
├── Dockerfile             # Container configuration
└── package.json           # Backend dependencies
```

## API Endpoints

### Business Management

- `GET /api/businesses` - Get all businesses
- `GET /api/businesses/:id` - Get single business (TODO: implement)
- `POST /api/businesses` - Create new business
- `PUT /api/businesses/:id` - Update business
- `DELETE /api/businesses/:id` - Delete business

### System

- `GET /health` - Health check endpoint
- `GET /api/status` - Development status and live reload info

## Frontend Development

The React frontend provides a user interface for the API. It includes:

- **Business Management**: Create, edit, delete business information
- **Form Handling**: Input validation and error handling
- **API Integration**: Direct axios calls to backend endpoints
- **Material-UI Components**: Modern, responsive interface
- **TODO Placeholders**: Clear guidance for interview implementation

## Sample Data

The application comes with pre-loaded sample data:

### Businesses

- **ABC Plumbing Co** (Austin, Texas)
  - Services: Pipe Repair, Drain Cleaning, Water Heater Installation
- **XYZ Electric** (Denver, Colorado)
  - Services: Electrical Wiring, Panel Upgrades, Light Installation

### Database Reset

Between interviews, reset the database to ensure clean state:

```bash
docker-compose down -v && docker-compose up app frontend
```

### Frontend Setup

```bash
cd frontend
npm install
npm start
```

The frontend will run on http://localhost:3001 and proxy API requests to the backend.

## Development

This project follows TDD methodology - tests are written first, then implementation follows.

## Live Reloading Features

This project includes comprehensive live reloading support:

- **Nodemon Integration**: Automatic server restart on file changes
- **File Watching**: Monitors `src/` and `tests/` directories
- **Docker Support**: Live reloading works inside Docker containers
- **Debug Mode**: Optional debugging with `--inspect` flag
- **Smart Restart**: Ignores test files and node_modules for faster restarts

## 🔧 Troubleshooting

### Port Already in Use

```bash
# Check what's using the ports
lsof -i :3000
lsof -i :3001

# Stop conflicting services or change ports in docker-compose.yml
```

### Container Won't Start

```bash
# Check logs
docker-compose logs

# Rebuild containers
docker-compose build --no-cache
```

### Database Issues

```bash
# Reset database
docker-compose down -v
docker-compose up app frontend
```

### Frontend Not Loading

```bash
# Check if frontend container is running
docker ps

# View frontend logs
docker-compose logs frontend
```

## Docker Benefits

Using Docker for this interview project provides several advantages:

- **Consistency**: Same environment across all machines (interviewer, candidate, CI/CD)
- **Isolation**: No conflicts with local Node.js versions or dependencies
- **Reproducibility**: Easy to spin up identical development environments
- **Portability**: Works on any system with Docker installed
- **Complete Stack**: MongoDB + Backend + Frontend all in one command
- **Live Reloading**: Full hot-reload support inside containers

## Database

### MongoDB (Docker)

The application uses MongoDB running in Docker. The database is automatically configured and includes sample data.

**Features:**

- **Automatic Setup**: MongoDB starts with the application
- **Sample Data**: Pre-loaded businesses for testing
- **Persistent Storage**: Data persists between container restarts
- **Reset Capability**: Clean database for each interview

## Interview Focus

This project is designed for technical interviews and focuses on:

- **Frontend-Backend Integration** - Connecting React to Express API
- **CRUD Operations** - Full create, read, update, delete functionality
- **Error Handling** - Proper validation and user feedback
- **API Development** - Building RESTful endpoints
- **Form Management** - Handling user input and validation

## Requirements

- **Docker & Docker Compose** (required for interview setup)
- Node.js 18+ (optional, for local development)
