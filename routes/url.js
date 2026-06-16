const express = require('express');

const {handleGenerationNewShortURL,handleGetAnalytics,handleGetRedirect} = require("../controllers/url");

const router = express.Router();

router.post('/',handleGenerationNewShortURL);

router.get('/:shortId', handleGetRedirect);

router.get('/analytics/:shortId', handleGetAnalytics);

module.exports = router;