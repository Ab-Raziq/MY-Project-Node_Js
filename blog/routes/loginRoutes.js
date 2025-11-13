
const express = require('express');
const router = express.Router();
const { loginUser } = require('../controllers/userController');

router.get('/login', (req, res) => {
  res.render('login', { error: '' });
});

router.post('/login', loginUser);

router.get('/logout', (req, res) => {
  req.session.destroy(err => {
    res.redirect('/auth/login');
  });
});

module.exports = router;