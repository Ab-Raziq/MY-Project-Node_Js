
const express = require('express');
const blogRouter = express.Router();
const blogController = require('../controllers/blogController');
const upload = require('../config/upload');
const blogValidation = require('../validation/blogValidation');
// Blog routes

blogRouter.get('/', blogController.blog_index);

blogRouter.get('/add', blogController.createForm);
blogRouter.post('/add', upload.single('image'), blogValidation, blogController.createBlog);

blogRouter.get('/edit/:id', blogController.editForm);
blogRouter.post('/edit/:id', upload.single('image'), blogValidation,blogController.updateBlog);

blogRouter.get('/delete/:id', blogController.deleteBlog);




module.exports = blogRouter;