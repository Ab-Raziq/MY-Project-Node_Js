const { body } = require('express-validator');

const slideValidation = [
    body('title').notEmpty().withMessage('Title is required'),
    body('text').notEmpty().withMessage('Text is required'),
   
];

module.exports = slideValidation;