const express = require('express');
const router = express.Router();
const analyticsController = require('../controllers/analytics.controller');

// Public route to track visitor activity and heartbeats
router.post('/track', analyticsController.trackSession);

// Admin route to get dashboard statistics and sessions list
router.get('/dashboard', analyticsController.getDashboardAnalytics);

// Admin route to get a specific session's full journey timeline
router.get('/session/:sessionId', analyticsController.getSessionDetail);

// Admin route to clear analytics logs
router.delete('/clear', analyticsController.clearAnalyticsData);

module.exports = router;
