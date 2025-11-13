const express = require('express');
const blogRouter = express.Router();
const blogController = require('../controllers/blogController');

blogRouter.get('/', blogController.homeblog);


blogRouter.get('/blogs', blogController.blogs);


blogRouter.get('/:id', blogController.singlepage);
blogRouter.post('/:id/comments', blogController.addComment);

module.exports = blogRouter;