
const express = require('express');
const router = express.Router();
const { signupUser } = require('../controllers/userController');
const singupValidation = require('../validation/singnupValidation');
const user = require('../config/user');

router.get('/', (req, res) => {
  res.render('signup', { 
    title: 'Sign Up', 
    errors: {} ,
    oldInput:req.body
  });
});

router.post('/', user.single('image'),singupValidation,signupUser);

module.exports = router;