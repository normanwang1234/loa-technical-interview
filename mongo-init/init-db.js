// Simplified MongoDB initialization script for 1-hour interview
db = db.getSiblingDB('ai_content_generator');

// Create businesses collection with simple validation
db.createCollection('businesses', {
  validator: {
    $jsonSchema: {
      bsonType: 'object',
      required: ['name', 'city', 'state', 'services'],
      properties: {
        name: {
          bsonType: 'string',
          description: 'Business name must be a string and is required',
        },
        city: {
          bsonType: 'string',
          description: 'City must be a string and is required',
        },
        state: {
          bsonType: 'string',
          description: 'State must be a string and is required',
        },
        services: {
          bsonType: 'array',
          items: {
            bsonType: 'string',
          },
          description: 'Services must be an array of strings',
        },
      },
    },
  },
});

// Create simple indexes for performance
db.businesses.createIndex({ name: 1 });

print('✅ Database initialized successfully');
print('✅ Businesses collection created with simple validation');
print('✅ Indexes created for optimal performance');
