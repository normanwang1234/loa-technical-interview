import React from 'react';
import { Box, Card, CardContent, Typography, Alert } from '@mui/material';

const BusinessManager = () => {
  return (
    <Box>
      <Typography variant='h4' component='h2' gutterBottom>
        🏢 Business Management
      </Typography>

      {/* TODO Comment for Interviewee */}
      <Alert severity='info' sx={{ mb: 3 }}>
        <Typography variant='h6' gutterBottom>
          🎯 TODO: Business CRUD Operations
        </Typography>
        <Typography>
          Implement the following features:
          <br />
          1. Load businesses from API
          <br />
          2. Create new businesses with validation
          <br />
          3. Edit existing businesses
          <br />
          4. Delete businesses with confirmation
          <br />
          5. Manage business services (add/remove)
          <br />
          6. Handle loading and error states
        </Typography>
      </Alert>

      {/* Create/Edit Business Form */}
      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Typography variant='h6' gutterBottom>
            Create New Business
          </Typography>
          <Alert severity='info'>TODO: Create/Edit Business Form</Alert>
        </CardContent>
      </Card>

      {/* Businesses List */}
      <Typography variant='h5' component='h3' gutterBottom>
        Existing Businesses
      </Typography>

      <Alert severity='info'>TODO: Display list of businesses here</Alert>
    </Box>
  );
};

export default BusinessManager;
