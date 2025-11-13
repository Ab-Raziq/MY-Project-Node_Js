function isAuthenticated(req, res, next) {
  if (req.session && req.session.loggedIn) {
    return next();
  } else {
    res.redirect('/auth/login');
  }
}
module.exports = isAuthenticated;