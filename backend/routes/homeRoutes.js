const express = require('express');

const router = express.Router();

const {
    getAvailableHomes
} = require('../controllers/homeController');

//get all available homes
router.get('/', getAvailableHomes);

module.exports = router;