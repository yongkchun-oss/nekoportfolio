// backend/src/routes/api.js
const express = require('express');
const ContentController = require('../controllers/contentController');

const router = express.Router();
const contentController = new ContentController();

function setRoutes(app) {
    router.post('/generate', contentController.generateContent);
    router.post('/analyze', contentController.analyzeData);
    router.post('/optimize', contentController.optimizePerformance);

    app.use('/api', router);
}

module.exports = setRoutes;