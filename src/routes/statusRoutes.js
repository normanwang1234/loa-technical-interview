// GET /api/status - Development status endpoint
module.exports = app => {
  app.get('/api/status', (req, res) => {
    console.log('Status: OK');
    res.json({
      success: true,
      message: 'Live reloading is working!',
      timestamp: new Date().toISOString(),
      environment: process.env.NODE_ENV || 'development',
      features: {
        nodemon: true,
        liveReload: true,
        docker: process.env.DOCKER === 'true',
        hotReload: true,
      },
    });
  });
};
