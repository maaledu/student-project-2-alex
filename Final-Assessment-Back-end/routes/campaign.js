
const { Router } = require('express');
const { 
    createNewCampaign,
    getCampaignbyId,
    getCampaigns,
    contributeToCampaign,
    updateCampaign,
    closeCampaign,
    viewContributions
} = require('../controller/campaign');

const { auth } = require('../middleware/middleware');

const campaignRoute = Router();

campaignRoute
    .post('/campaign', createNewCampaign) 
    .get('/campaignlist', getCampaigns) 
    .get('/contributions/:campaignId', viewContributions) 
    .get('/campaign/:campaignId', getCampaignbyId) 
    .put('/campaign/:campaignId', auth, updateCampaign) 
    .put('/campaign/:campaignId/close', auth, closeCampaign) 
    .put('/campaign/:campaignId/contribute', contributeToCampaign) 


module.exports = { campaignRoute };

