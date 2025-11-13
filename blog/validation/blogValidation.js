const { body } = require('express-validator');

const blogValidation = [
    body('title').notEmpty().withMessage('Title is required'),
    body('excerpt').notEmpty().withMessage('Excerpt is required'),
    body('description').notEmpty().withMessage('Enter Your Description'),
];

module.exports = blogValidation;