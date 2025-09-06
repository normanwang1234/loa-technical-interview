# TDD Technical Interview Project: AI Content Generator API

## Project Overview

This is a RESTful API for an AI-powered content generation system built using Test-Driven Development (TDD) methodology.

## Features

- Content Template Management (CRUD operations)
- AI Content Generation with placeholder replacement
- Business Data Management
- SEO validation for generated content

## Tech Stack

- **Backend:** Node.js with Express.js
- **Database:** In-memory storage (JSON objects)
- **Testing:** Jest
- **AI API:** Mock OpenAI service

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Run tests:
   ```bash
   npm test
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

## Project Structure

```
├── src/
│   ├── app.js
│   ├── routes/
│   ├── services/
│   └── models/
├── tests/
│   ├── routes/
│   └── services/
└── package.json
```

## API Endpoints

- `POST /api/templates` - Create a new template
- `GET /api/templates` - Get all templates
- `GET /api/templates/:id` - Get specific template
- `PUT /api/templates/:id` - Update template
- `DELETE /api/templates/:id` - Delete template
- `POST /api/businesses` - Create a new business
- `GET /api/businesses` - Get all businesses
- `POST /api/content/generate` - Generate content

## Development

This project follows TDD methodology - tests are written first, then implementation follows.
