# Business Manager Frontend

## 🎯 Technical Interview - Frontend Implementation

This React frontend provides a user interface for the Business Management API. It's designed to test core full-stack development skills in a 1-hour technical interview.

## 📋 Interview Tasks

### **Task 1: Frontend-Backend Integration (15 minutes)**

**Goal**: Connect the frontend to the backend API

**What to implement:**

- [ ] **Implement `loadBusinesses` function** - Fetch businesses from `/api/businesses`
- [ ] **Display businesses in UI** - Show business list with proper formatting
- [ ] **Add loading states** - Show loading indicators during API calls
- [ ] **Handle errors** - Display error messages when API calls fail

**Bonus Task:**

- [ ] **Replace TODO TextFields** - Implement actual form inputs for business data

### **Task 2: Form Implementation (15 minutes)**

**Goal**: Create a functional business creation form

**What to implement:**

- [ ] **Implement `handleSubmit` function** - Submit new business to `/api/businesses`
- [ ] **Add form validation** - Validate required fields (name, city, state)
- [ ] **Handle success/error states** - Show feedback after form submission
- [ ] **Refresh business list** - Update the list after successful creation
- [ ] **Reset form** - Clear form after successful submission

### **Task 3: Error Handling (15 minutes)**

**Goal**: Implement robust error handling and user feedback

**What to implement:**

- [ ] **Network error handling** - Handle API connection issues
- [ ] **Validation error display** - Show server validation errors
- [ ] **Loading states** - Prevent multiple submissions
- [ ] **User feedback** - Clear success/error messages

### **Task 4: API Integration (15 minutes)**

**Goal**: Test and integrate with backend endpoints

**What to implement:**

- [ ] **Test all CRUD operations** - Create, read, update, delete businesses
- [ ] **Handle edge cases** - Empty lists, invalid data, network timeouts
- [ ] **Optimize user experience** - Smooth interactions and feedback

## 🚀 Getting Started

### Prerequisites

- **Docker & Docker Compose** (recommended)
- Node.js 18+ (optional, for local development)
- Backend API running on port 3001

### Quick Start (Docker - Recommended)

```bash
# From project root - starts both frontend and backend
docker-compose up app frontend

# Frontend will be available at: http://localhost:3000
# Backend API at: http://localhost:3001/api
```

### Local Development (Optional)

```bash
# Install dependencies
cd frontend
npm install

# Start development server
npm start

# Frontend will be available at: http://localhost:3000
```

## 🏗️ Project Structure

```
frontend/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   └── BusinessManager.js    # Main interview component
│   ├── App.js                    # Main app component
│   ├── App.css                   # App styles
│   ├── index.js                  # React entry point
│   └── index.css                 # Global styles
├── package.json                  # Dependencies and scripts
└── README.md                     # This file
```

## 🎨 UI Components

### BusinessManager Component

The main component for the interview includes:

- **Business List Display** - Shows existing businesses
- **Create Business Form** - TODO placeholders for form inputs
- **Loading States** - TODO placeholders for loading indicators
- **Error Handling** - TODO placeholders for error messages

### Material-UI Integration

The project uses Material-UI components:

- **Typography** - Consistent text styling
- **Grid** - Responsive layout system
- **Alert** - TODO placeholders (to be replaced with TextFields)
- **Button** - Action buttons
- **Card** - Business display cards

## 🔧 Available Scripts

```bash
# Start development server
npm start

# Build for production
npm run build

# Run tests (if implemented)
npm test

# Eject from Create React App (not recommended)
npm run eject
```

## 📡 API Integration

### Backend Endpoints

The frontend integrates with these backend endpoints:

- `GET /api/businesses` - Fetch all businesses
- `GET /api/businesses/:id` - Fetch single business (TODO: implement)
- `POST /api/businesses` - Create new business
- `PUT /api/businesses/:id` - Update business
- `DELETE /api/businesses/:id` - Delete business

### Axios Configuration

The project uses Axios for API calls:

```javascript
// Example API call
const response = await axios.get('/api/businesses');
const businesses = response.data.data;
```

## 🎯 Interview Success Criteria

### **Passing (Complete 2/4 tasks)**

- Basic frontend-backend connection
- Simple form implementation
- Basic error handling

### **Strong Performance (Complete 3/4 tasks)**

- Solid API integration
- Good form validation
- Proper error handling
- User feedback implementation

### **Excellent Performance (Complete all 4 tasks)**

- Complete CRUD functionality
- Robust error handling
- Smooth user experience
- Clean, maintainable code

## 🐛 Common Issues & Solutions

### CORS Errors

```bash
# Backend should handle CORS automatically
# If issues persist, check backend is running on port 3001
```

### API Connection Issues

```bash
# Verify backend is running
curl http://localhost:3001/health

# Check frontend proxy configuration
# Should proxy to http://app:3000 in Docker
```

### Build Issues

```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

## 📚 Resources

- [React Documentation](https://reactjs.org/docs)
- [Material-UI Components](https://mui.com/components/)
- [Axios Documentation](https://axios-http.com/docs/intro)
- [Docker Compose](https://docs.docker.com/compose/)

## 🎉 Interview Tips

1. **Start with the basics** - Get the API connection working first
2. **Test frequently** - Use the browser dev tools to debug
3. **Handle errors gracefully** - Show meaningful error messages
4. **Focus on user experience** - Loading states and feedback matter
5. **Ask questions** - Clarify requirements if needed

Good luck with your interview! 🚀
