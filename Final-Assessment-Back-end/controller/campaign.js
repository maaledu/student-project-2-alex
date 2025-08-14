const Joi = require('joi');
require('dotenv').config();
const{ Pool }= require('pg');
const dotenv = require('dotenv');
const { response } = require('express');

dotenv.config();

const pool = new Pool ({
    user: process.env.PGUSER,
    host: process.env.PGHOST,
    database: process.env.PGDATABASE,
    password: process.env.PGPASSWORD,
    port: process.env.PGPORT,
});



async function createNewCampaign(req, res) {
    try {
        const { title, description, goalamount, id, walletaddress, enddate } = req.body;

        // Validate required fields
        if (!title || !description || !goalamount || !id || !walletaddress || !enddate) {
            return res.status(400).json({
                message: "Missing vital details for campaign",
                succeeded: false,
                data: null
            });
        }

        const result = await pool.query(
            `INSERT INTO campaign
             (title, description, goalamount, currentamount, id, enddate, walletaddress)
             VALUES ($1, $2, $3, $4, $5, $6, $7)
             RETURNING *`,
            [title, description, Number(goalamount), 0, id, enddate, walletaddress]
        );

        res.json({
            message: 'Campaign created successfully',
            succeeded: true,
            data: result.rows[0]
        });

    } catch (error) {
        console.error(error);
        res.status(error?.statusCode || 500).json({
            message: error?.message || 'An error occurred while creating the campaign',
            succeeded: false,
            data: null
        });
    }
}
async function getCampaignbyId(req, res) {
    try {
        const { campaignId } = req.params;

        const result = await pool.query(`SELECT * from campaign WHERE id='${campaignId}'`);

        if (!result || result.rows.length === 0) {
            const err = new Error('Campaign not found');
            err.statusCode = 404;
            throw err;
        }

        res.json({
            message: 'Campaign retrieved successfully',
            succeeded: true,
            data: result.rows
        });
    } catch (error) {
        const message = error?.message;
        const statusCode = error?.statusCode || 500;
        res.status(statusCode).json({
            message,
            succeeded: false,
            data: null
        });
    }
}
async function getCampaigns(req, res) {
    try {
        const campaigns = await pool.query('SELECT * FROM campaign')
        if (!campaigns || campaigns.length === 0) {
            return res.status(404).json({
                message: 'No campaigns found',
                succeeded: false,
                data: []
            });
        }

        res.json({
            message: 'Campaigns retrieved successfully',
            succeeded: true,
            data: campaigns.rows
        });
    } catch (error) {
        const message = error?.message;
        const statusCode = error?.statusCode || 500;
        res.status(statusCode).json({
            message,
            succeeded: false,
            data: null
        });
    }
}

async function closeCampaign(req, res) {
    try {
        const { campaignId } = req.params;

        const result = await pool.query('DELETE FROM campaign WHERE id = $1 RETURNING *', [campaignId]);
        if (!result || result.rows.length === 0) {
            const err = new Error('Campaign not found');
            err.statusCode = 404;
            throw err;
        }
        res.json({
            message: 'Campaign closed successfully',
            succeeded: true,
            data: null
        });
        
    } catch (error) {
        const message = error?.message;
        const statusCode = error?.statusCode || 500;
        response.status(statusCode).json({
            message,
            succeeded: false,
            data: null
        });
    }
}
async function updateCampaign(req, res) {
    try {
        const { campaignId } = req.params;
        const { title, description, goalAmount,  enddate } = req.body;
        
        const campaign = await pool.query('UPDATE ', campaignId , ' SET' , { title, description, goalAmount,  enddate });
        if (!campaign) {
            const err = new Error('Campaign not found');
            err.statusCode = 404;
            throw err;
        }

        res.json({
            message: 'Campaign updated successfully',
            succeeded: true,
            data: campaign
        });
    }
    catch (error) {
        const message = error?.message;
        const statusCode = error?.statusCode || 500;
        response.status(statusCode).json({
            message,
            succeeded: false,
            data: null
        });
    }
}


async function contributeToCampaign(req, res) {
    try {
        const { campaignId } = req.params;
        const { id, campaign_id, contributor_address, amount, contribution_date} = req.body;

        if (!amount || amount <= 0) {
            const err = new Error('Contribution amount must be greater than 0');
            err.statusCode = 400;
            throw err;
        }

        const campaignResult = await pool.query('SELECT * FROM campaign WHERE id = $1', [campaignId]);
        if (!campaignResult || campaignResult.rows.length === 0) {
            const err = new Error('Campaign not found');
            err.statusCode = 404;
            throw err;
        }

        await pool.query(
            'UPDATE campaign SET currentamount = currentamount + $1 WHERE id = $2',
            [amount, campaignId]
        );

        const contribution = await pool.query(
            `INSERT INTO contributions (id, campaign_id, contributor_address, amount, contribution_date)
             VALUES ($1, $2, $3, $4, $5) RETURNING *`,
            [id, campaign_id, contributor_address, amount, contribution_date]
        );
        if (campaignResult.rows[0].currentamount >= campaignResult.rows[0].goalamount) {
            await closeCampaign({ params: { campaignId } }, res);
        }

        res.json({
            message: 'Contribution added successfully',
            succeeded: true,
            data: contribution.rows[0]
        });
    } catch (error) {
        const message = error?.message;
        const statusCode = error?.statusCode || 500;
        response.status(statusCode).json({
            message,
            succeeded: false,
            data: null
        });
    }
}

async function viewContributions (req, res) {
    try {
        const { campaignId } = req.params;

        const contributions = await pool.query('SELECT * FROM contributions WHERE campaign_id = $1', [campaignId]);
        if (!contributions || contributions.rows.length === 0) {
            return res.status(404).json({
                message: 'No contributions found for this campaign',
                succeeded: false,
                data: []
            });
        }

        res.json({
            message: 'Contributions retrieved successfully',
            succeeded: true,
            data: contributions.rows
        });
    } catch (error) {
        const message = error?.message;
        const statusCode = error?.statusCode || 500;
        response.status(statusCode).json({
            message,
            succeeded: false,
            data: null
        });
    }
}

module.exports = {
    createNewCampaign,
    getCampaignbyId,
    getCampaigns,
    closeCampaign,
    updateCampaign,
    contributeToCampaign,
    viewContributions,
};
