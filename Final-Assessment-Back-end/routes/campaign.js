
const { Router } = require('express');
const { 
    createNewCampaign,
    getCampaignbyId,
    getCampaigns,
    contributeToCampaign,
    updateCampaign,
    closeCampaign 
} = require('../controller/campaign');

const { auth } = require('../middleware/middleware');

const campaignRoute = Router();

campaignRoute

    .post('/campaign', auth, createNewCampaign)
    .get('/campaignlist', getCampaigns)
    .get('/campaign/:campaignId', getCampaignbyId)
    .put('/campaign/:campaignId', auth, updateCampaign)
    .put('/campaign/:campaignId/close', auth, closeCampaign)
    .put('/campaign/:campaignId/contribute', auth, contributeToCampaign)


module.exports = { campaignRoute };

