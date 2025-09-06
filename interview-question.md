# TDD Technical Interview Project: AI Content Generator API

## Project Overview

**Time Limit:** 60 minutes  
**Objective:** Build a RESTful API for an AI-powered content generation system using Test-Driven Development (TDD) methodology.

This project simulates a core component of the Lead Oracle AI platform - generating SEO-optimized content for local businesses using AI APIs with dynamic placeholder replacement.

## Project Requirements

### Core Features to Implement

1. **Content Template Management**

   - Create, read, update, delete content templates
   - Templates contain placeholders like `{{CITY}}`, `{{STATE}}`, `{{BUSINESS_NAME}}`

2. **AI Content Generation**

   - Generate content using OpenAI API (mock implementation)
   - Replace placeholders with actual business data
   - Validate generated content meets SEO requirements

3. **Business Data Management**
   - Store business information (name, city, state, services)
   - Support CRUD operations for business data

### Technical Stack

- **Backend:** Node.js with Express.js
- **Database:** In-memory storage (JSON objects) for simplicity
- **Testing:** Jest (pre-configured)
- **AI API:** Mock OpenAI service (provided)

## Project Structure

```
tdd-interview-project/
├── package.json
├── jest.config.js
├── src/
│   ├── app.js
│   ├── routes/
│   │   ├── templates.js
│   │   ├── businesses.js
│   │   └── content.js
│   ├── services/
│   │   ├── templateService.js
│   │   ├── businessService.js
│   │   └── aiService.js
│   └── models/
│       ├── Template.js
│       └── Business.js
├── tests/
│   ├── routes/
│   │   ├── templates.test.js
│   │   ├── businesses.test.js
│   │   └── content.test.js
│   └── services/
│       ├── templateService.test.js
│       ├── businessService.test.js
│       └── aiService.test.js
└── README.md
```

## Starter Files Provided

### package.json

```json
{
  "name": "tdd-interview-project",
  "version": "1.0.0",
  "description": "AI Content Generator API - TDD Interview Project",
  "main": "src/app.js",
  "scripts": {
    "test": "jest --watch",
    "test:ci": "jest",
    "start": "node src/app.js",
    "dev": "nodemon src/app.js"
  },
  "dependencies": {
    "express": "^4.18.2",
    "cors": "^2.8.5"
  },
  "devDependencies": {
    "jest": "^29.7.0",
    "supertest": "^6.3.3",
    "nodemon": "^3.0.1"
  },
  "jest": {
    "testEnvironment": "node",
    "collectCoverage": true,
    "coverageDirectory": "coverage",
    "testMatch": ["**/tests/**/*.test.js"]
  }
}
```

### Mock AI Service (src/services/aiService.js)

```javascript
// Mock OpenAI service for testing
class MockAIService {
  async generateContent(prompt, businessData) {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 100));

    // Mock content generation with placeholder replacement
    let content = prompt;
    Object.keys(businessData).forEach(key => {
      const placeholder = `{{${key.toUpperCase()}}}`;
      content = content.replace(
        new RegExp(placeholder, 'g'),
        businessData[key]
      );
    });

    // Add some AI-generated flavor
    content += `\n\nThis content was generated using AI technology to help ${businessData.BUSINESS_NAME} reach more customers in ${businessData.CITY}, ${businessData.STATE}.`;

    return {
      content,
      wordCount: content.split(' ').length,
      seoScore: Math.floor(Math.random() * 40) + 60, // 60-100
    };
  }
}

module.exports = new MockAIService();
```

## Test-Driven Development Requirements

### Phase 1: Template Management (15 minutes)

**Write tests first, then implement:**

1. **Template CRUD Operations**

   ```javascript
   // tests/routes/templates.test.js
   describe('Template Routes', () => {
     test('POST /api/templates - should create a new template', async () => {
       // Test implementation
     });

     test('GET /api/templates - should return all templates', async () => {
       // Test implementation
     });

     test('GET /api/templates/:id - should return specific template', async () => {
       // Test implementation
     });

     test('PUT /api/templates/:id - should update template', async () => {
       // Test implementation
     });

     test('DELETE /api/templates/:id - should delete template', async () => {
       // Test implementation
     });
   });
   ```

2. **Template Validation**
   - Template must have required fields: `name`, `content`, `category`
   - Content must contain at least one placeholder
   - Template name must be unique

### Phase 2: Business Data Management (15 minutes)

**Write tests first, then implement:**

1. **Business CRUD Operations**

   ```javascript
   // tests/routes/businesses.test.js
   describe('Business Routes', () => {
     test('POST /api/businesses - should create a new business', async () => {
       // Test implementation
     });

     test('GET /api/businesses - should return all businesses', async () => {
       // Test implementation
     });

     // Additional CRUD tests...
   });
   ```

2. **Business Data Validation**
   - Required fields: `name`, `city`, `state`, `services`
   - Services must be an array with at least one service
   - City and state must be valid strings

### Phase 3: AI Content Generation (20 minutes)

**Write tests first, then implement:**

1. **Content Generation Endpoint**

   ```javascript
   // tests/routes/content.test.js
   describe('Content Generation', () => {
     test('POST /api/content/generate - should generate content with placeholders replaced', async () => {
       // Test implementation
     });

     test('POST /api/content/generate - should validate SEO requirements', async () => {
       // Test implementation
     });

     test('POST /api/content/generate - should handle missing business data', async () => {
       // Test implementation
     });
   });
   ```

2. **SEO Validation**
   - Generated content must be between 300-800 words
   - Must contain business name and location
   - Must have SEO score above 70

### Phase 4: Integration & Edge Cases (10 minutes)

**Write tests first, then implement:**

1. **Error Handling**

   - Invalid template ID
   - Invalid business ID
   - AI service failures
   - Malformed requests

2. **Data Relationships**
   - Generate content for specific business-template combination
   - Validate business has required data for template placeholders

## Sample Data

### Template Examples

```javascript
const sampleTemplates = [
  {
    id: 1,
    name: 'Plumbing Service Page',
    category: 'plumbing',
    content:
      'Looking for reliable plumbing services in {{CITY}}, {{STATE}}? {{BUSINESS_NAME}} provides expert plumbing solutions for residential and commercial properties. Our experienced team handles everything from leak repairs to complete plumbing installations.',
  },
  {
    id: 2,
    name: 'Electrician Service Page',
    category: 'electrical',
    content:
      'Need electrical services in {{CITY}}, {{STATE}}? {{BUSINESS_NAME}} is your trusted local electrician. We offer 24/7 emergency electrical services, installations, and repairs for homes and businesses throughout {{STATE}}.',
  },
];
```

### Business Examples

```javascript
const sampleBusinesses = [
  {
    id: 1,
    name: 'ABC Plumbing Co',
    city: 'Austin',
    state: 'Texas',
    services: ['Emergency Repairs', 'Pipe Installation', 'Drain Cleaning'],
  },
  {
    id: 2,
    name: 'XYZ Electric',
    city: 'Denver',
    state: 'Colorado',
    services: [
      'Electrical Installation',
      'Panel Upgrades',
      'Emergency Service',
    ],
  },
];
```

## Evaluation Criteria

### Technical Skills (40%)

- **TDD Methodology:** Writes tests before implementation
- **Test Quality:** Comprehensive test coverage, edge cases
- **Code Quality:** Clean, readable, well-structured code
- **API Design:** RESTful endpoints, proper HTTP status codes

### Problem-Solving (30%)

- **Debugging:** Ability to identify and fix test failures
- **Edge Cases:** Handles error scenarios and validation
- **Integration:** Properly connects different components
- **Optimization:** Efficient algorithms and data structures

### Communication & Process (30%)

- **Thinking Process:** Explains approach and decisions
- **Cursor Usage:** Demonstrates effective use of AI assistance
- **Time Management:** Completes tasks within time constraints
- **Documentation:** Clear comments and README updates

## Interview Process

### Setup (5 minutes)

1. Provide project repository with starter files
2. Explain requirements and time constraints
3. Allow candidate to ask clarifying questions

### Development (50 minutes)

1. **Observe TDD Process:** Watch how they write tests first
2. **Monitor Cursor Usage:** See how they leverage AI assistance
3. **Assess Problem-Solving:** Note debugging and iteration approach
4. **Check Communication:** Listen to their thinking process

### Review (5 minutes)

1. Run test suite together
2. Review code quality and architecture
3. Discuss challenges and solutions
4. Ask about improvements and next steps

## Red Flags to Watch For

### Technical Red Flags

- Writes implementation before tests
- Ignores failing tests
- Poor error handling
- Inefficient algorithms
- No validation or edge case handling

### Process Red Flags

- Doesn't ask clarifying questions
- Gets stuck without seeking help
- Poor time management
- Incomplete implementation
- No documentation or comments

## Green Flags to Look For

### Technical Excellence

- Follows TDD methodology strictly
- Comprehensive test coverage
- Clean, maintainable code
- Proper error handling
- Good API design

### Process Excellence

- Asks clarifying questions
- Uses Cursor effectively for problem-solving
- Explains thinking process clearly
- Manages time well
- Documents decisions and approach

## Success Metrics

### Minimum Requirements

- All CRUD operations for templates and businesses
- Basic content generation with placeholder replacement
- At least 80% test coverage
- Proper error handling for main scenarios

### Excellent Performance

- Complete implementation of all features
- Comprehensive test coverage (90%+)
- Advanced error handling and validation
- Clean, well-documented code
- Demonstrates understanding of TDD principles

## Post-Interview Discussion

### Technical Questions

1. "Walk me through your TDD approach - why did you start with tests?"
2. "How did you decide on your API design and data structure?"
3. "What challenges did you face, and how did you solve them?"
4. "How would you improve this system for production use?"

### Cursor Usage Questions

1. "How did you use Cursor to help with this project?"
2. "What prompts worked best for you?"
3. "How did you validate the AI-generated code?"
4. "What would you do differently with AI assistance next time?"

This project provides a realistic, time-constrained challenge that showcases both technical skills and the candidate's approach to problem-solving with modern AI tools like Cursor.
