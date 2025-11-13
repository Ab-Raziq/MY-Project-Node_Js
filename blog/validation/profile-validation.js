const { body } = require('express-validator');

const profileUpdateValidation = [
    body('name').notEmpty().withMessage('Name is required'),
    body('email').isEmail().withMessage('Valid email is required'),
    body('phone')
        .isNumeric()
        .withMessage('Invalid phone number'),
];

module.exports = profileUpdateValidation;