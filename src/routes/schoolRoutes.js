const express = require('express');
const { body, query } = require('express-validator');
const router = express.Router();
const schoolController = require('../controllers/schoolController');

// Add School Endpoint
router.post(
    '/addSchool',
    [
        body('name').notEmpty().withMessage('Name is required'),
        body('address').notEmpty().withMessage('Address is required'),
        body('latitude').isFloat().withMessage('Latitude must be a valid float value'),
        body('longitude').isFloat().withMessage('Longitude must be a valid float value')
    ],
    schoolController.addSchool
);

// List Schools Endpoint
router.get(
    '/listSchools',
    [
        query('latitude').isFloat().withMessage('Latitude must be a valid float value'),
        query('longitude').isFloat().withMessage('Longitude must be a valid float value')
    ],
    schoolController.listSchools
);

module.exports = router;
