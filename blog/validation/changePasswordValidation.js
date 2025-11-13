const { body } = require('express-validator');

const changePasswordValidation = [
  body('currentpassword')
    .notEmpty()
    .withMessage('Current password is required'),

  body('newpassword')
    .isLength({ min: 6 })
    .withMessage('New password must be at least 6 characters'),
  body('confirmpassword')
    .custom((value, { req }) => {
      if (value !== req.body.newpassword) {
        throw new Error('Confirm password does not match new password');
      }
      return true;
    })  
];

module.exports = changePasswordValidation;