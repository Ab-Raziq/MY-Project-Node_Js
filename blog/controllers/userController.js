const User = require('../models/user');
const fs = require('fs');
const path = require('path');
const bcrypt = require('bcrypt');
const saltRounds = 10;

const { validationResult } = require('express-validator');

const user_index = async (req, res) => {
  try {
    const users = await User.find().sort({ _id: -1 });
    res.render('admin/users/users', { title: 'List Of Users', users: users, userId: req.session.userId });
  } catch (err) {
    console.error('Error fetching users:', err);
    res.status(500).send('Error fetching users');
  }
};

const createusersForm = (req, res) => {
  const successMessages = req.flash('success');
  const errorMessages = req.flash('error');
  res.render('admin/users/newusers', {
    title: 'Add Users',
    oldInput: {
      name: '',
      email: '',
      phone: ''
    },
    errors: {},
    success_msg:successMessages,
    error_msg:errorMessages
  });
};

const createUsers = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    const mappedErrors = errors.mapped();
    return res.render('admin/users/newusers', {
      title: 'Add Users',
      errors: mappedErrors,
      oldInput: {
        name: req.body.name,
        email: req.body.email,
        phone: req.body.phone,
      }
    });
  }

  const filename = req.file ? req.file.filename : '';

  try {
    const newUser = new User({
      name: req.body.name,
      email: req.body.email,
      phone: req.body.phone,
      image: filename
    });

    await newUser.save();

    req.flash('success', 'The User has been Add successfully.');
    res.redirect('/admin/users/add');
  } catch (err) {
    console.error(err);
     req.flash('success', 'An error occurred while Add the user.');
      res.redirect('/admin/users/add');
  
  }
};

const editForm = async (req, res) => {
  const successMessages = req.flash('success');
  const errorMessages = req.flash('error');
  try {
    const userId = req.params.id;
    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).send('Dont Founded User');
    }
   
    res.render('admin/users/edit', {
      title: 'Edit Users',
      user: user,
      oldInput: {
        name: user.name,
        email: user.email,
        phone: user.phone
      },
      errors: {},
      success_msg:successMessages,
      error_msg:errorMessages
    });
  } catch (err) {
    console.error(err);
    res.status(500).send('Error from Server');
  }
};

const updateUsers = async (req, res) => {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    const mappedErrors = errors.mapped();
    return res.render('admin/users/edit', {
      title: 'Edit User',
      errors: mappedErrors,
      oldInput: {
        name: req.body.name,
        email: req.body.email,
        phone: req.body.phone
      },
    });
  }
  try {
    const { name, email, phone } = req.body;
    const userId = req.params.id;
    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).send('Dont Find Your Users');
    }

    if (req.file) {
      if (user.image) {
        const oldImagePath = path.join(__dirname, '../public/user/', user.image);
        if (fs.existsSync(oldImagePath)) {
          fs.unlinkSync(oldImagePath);
        }
      }
      user.image = req.file.filename;
    }

    user.name = name;
    user.email = email;
    user.phone = phone;

    await user.save();

    req.flash('success', 'The User has been edited successfully.');
    res.redirect(`/admin/users/edit/${req.params.id}`);
  } catch (err) {
    req.flash('error', 'An error occurred while Edite the user.');
    res.redirect(`/admin/users/edit/${req.params.id}`);
  }
};

const deleteUser = async (req, res) => {
  const userId = req.params.id;
  try {
    const user = await User.findByIdAndDelete(userId)
    if (!user) {
      return res.status(404).send('Dont Founded User')
    }
    if (user.image) {
      const oldImagePath = path.join(__dirname, '../public/user/', user.image);
      if (fs.existsSync(oldImagePath)) {
        fs.unlinkSync(oldImagePath);
      }
    }
    await User.findByIdAndDelete(userId)
    res.redirect('/admin/users');
  } catch (err) {
    console.error(err);
    res.status(500).send('Error Update User');
  };
}


const getProfile = async (req, res) => {
  if (!req.session.user || !req.session.user._id) {
    return res.redirect('/login');
  }
  const userId = req.session.user._id;

  try {
    const user = await User.findById(userId);

    res.render('admin/users/profile', { user, title: 'Profile', errors: [], oldInput: { name: user.name, email: user.email, phone: user.phone } });
  } catch (err) {
    res.status(500).send('User not found');
  }
}

const updateProfile = async (req, res) => {
  try {

    let errors = validationResult(req);

    if (!req.session.user || !req.session.user._id) {
      return res.redirect('/login');
    }

    const userId = req.session.user._id;
    const user = await User.findById(userId);

    const mappedErrors = {};

    if (errors.isEmpty()) {


      const { email, name, phone } = req.body;

      const imageFile = req.file;

      user.email = email || user.email;
      user.name = name || user.name;
      user.phone = phone || user.phone;

      if (imageFile) {
        user.image = imageFile.filename;
      }

      await user.save();
      req.session.user = user;

      req.flash('success_msg', 'The profile has been updated successfully.');

      res.redirect('/admin/users/profile');
      return;

    } else {

      errors.array().forEach(err => {
        mappedErrors[err.path] = err.msg;
      });
    }

    return res.render('admin/users/profile', {
      user,
      title: 'Profile',
      message: '',
      errors: mappedErrors,
      oldInput: {
        name: req.body.name,
        email: req.body.email,
        phone: req.body.phone
      }
    });
  } catch (err) {
    req.flash('error_msg', 'The profile has been not been updated successfully, try again');
    res.redirect('/admin/users/profile');
  }
};

const getchangepassword = (req, res) => {
  res.render('admin/users/changepassword', {
    title: 'Change Password',
    oldInput: {},
    errors: {},
    success: null
  });
};
const changepassword = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.render('admin/users/changepassword', {
      title: 'Change Password',
      errors: errors.mapped(),
      oldInput: req.body,
      success: null
    });
  }

  try {
    const userId = req.session.user._id;
    const user = await User.findById(userId);
    if (!user) {
      return res.render('admin/users/changepassword', {
        title: 'Change Password',
        errors: { general: { msg: 'User not found' } },
        oldInput: req.body,
        success: null
      });
    }

    const match = await bcrypt.compare(req.body.currentpassword, user.password);
    if (!match) {
      return res.render('admin/users/changepassword', {
        title: 'Change Password',
        errors: { currentpassword: { msg: 'The current password is incorrect.' } },
        oldInput: req.body,
        success: null
      });
    }

    if (req.body.newpassword !== req.body.confirmpassword) {
      return res.render('admin/users/changepassword', {
        title: 'Change Password',
        errors: { confirmpassword: { msg: 'New passwords do not match' } },
        oldInput: req.body,
        success: null
      });
    }

    const hashedPassword = await bcrypt.hash(req.body.newpassword, saltRounds);
    user.password = hashedPassword;
    await user.save();

    return res.render('admin/users/changepassword', {
      title: 'Change Password',
      errors: {},
      oldInput: {},
      success: 'Password changed successfully.'
    });
  } catch (err) {
    console.error(err);
    return res.render('admin/users/changepassword', {
      title: 'Change Password',
      errors: { general: { msg: 'Error changing password' } },
      oldInput: req.body,
      success: null
    });
  }
};

const loginUser = async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await User.findOne({ email });

    if (!user) {
      return res.render('login', { 
        error: 'Your email is incorrect!', 
        email: email,
        password: ''
      });
    }

    const match = await bcrypt.compare(password, user.password);

    if (!match) {
      return res.render('login', { 
        error: 'Your password is incorrect!', 
        email: email,
        password: '' 
      });
    }

    req.session.user = user;
    req.session.loggedIn = true;

    res.redirect('/admin/blogs');

  } catch (err) {
    console.error(err);
    res.render('login', { error: 'You Have a Error', email: email, password: '' });
  }
};
const signupUser = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.render('signup', { 
      title: 'Sign Up',
      errors: errors.mapped(),
      oldInput:req.body
    });
  }

  try {
    const { email, password, name, phone } = req.body;
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.render('signup', {
        title: 'Sign Up',
        errors: { email: { msg: 'This email is already signed up' } },
        oldInput:req.body
      });
    }

    const hashedPassword = await bcrypt.hash(password, saltRounds);
    const newUser = new User({ name, email, password: hashedPassword, phone });
    await newUser.save();

    req.session.user = newUser;
    req.session.loggedIn = true;
    return res.redirect('/auth/login');

  } catch (err) {
    console.error(err);
    return res.render('signup', {
      title: 'Sign Up',
      errors: { general: { msg: 'Error during signup' } },
      oldInput:req.body
    });
  }
};
module.exports = {
  getProfile,
  updateProfile,
  changepassword,
  getchangepassword,
  user_index,
  createusersForm,
  createUsers,
  editForm,
  updateUsers,
  deleteUser,
  loginUser,
  signupUser
};