const express = require('express');
const userRouter = express.Router();
const userController = require('../controllers/userController');
const multer = require('multer');
const upload = multer();

const profileValidation = require('../validation/profile-validation');
const userValidation = require('../validation/userValidation');
const changepasswordValidation = require('../validation/changepasswordValidation');

const user = require('../config/user');


userRouter.get('/profile', userController.getProfile);
userRouter.post('/profile', user.single('image'), profileValidation, userController.updateProfile);

userRouter.get('/changepassword', userController.getchangepassword);
userRouter.post('/changepassword', upload.none(), changepasswordValidation,userController.changepassword);

userRouter.get('/', userController.user_index);

userRouter.get('/add', userController.createusersForm);
userRouter.post('/add', user.single('image'), userValidation ,userController.createUsers);

userRouter.get('/edit/:id', userController.editForm);
userRouter.post('/edit/:id', user.single('image'),userValidation, userController.updateUsers);

userRouter.get('/delete/:id', userController.deleteUser);




module.exports = userRouter;