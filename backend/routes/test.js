const express = require('express');
const router = express.Router();
const mongoose = require('mongoose');

router.get('/', async (req, res) => {
    try {
        const dbState = mongoose.connection.readyState;
        const dbStatus = {
            0: 'disconnected',
            1: 'connected',
            2: 'connecting',
            3: 'disconnecting',
        }[dbState];

        res.json({
            status: 'API is working',
            mongoDB: dbStatus,
            env: {
                PORT: process.env.PORT ? 'Set' : 'Not Set',
                MONGODB_URI: process.env.MONGODB_URI ? 'Set' : 'Not Set',
                JWT_SECRET: process.env.JWT_SECRET ? 'Set' : 'Not Set',
            }
        });
    } catch (err) {
        res.status(500).json({ msg: err.message });
    }
});

module.exports = router;
