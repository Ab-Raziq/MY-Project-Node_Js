const Blog = require('../models/blog');
const mongoose = require('mongoose');
const Slide = require('../models/slide');
const Comment = require('../models/Blogcomment');
const fs = require('fs');
const path = require('path');

// format date
const moment = require("moment");

const { validationResult } = require('express-validator');

// Admin controllers

const blog_index = (req, res) => {
    Blog.find().sort({ _id: -1 })
        .then(result => {
            res.render('admin/blog/blogs', { title: 'All Blogs', blogs: result });
        })
        .catch(err => {
            res.status(500).send("Not Find Your File");
        });
};

const createForm = ((req, res) => {
    const successMessages = req.flash('success');
    const errorMessages = req.flash('error');
    res.render('admin/blog/new', 
        { title: 'Add Blog', 
          oldInput: { title: '', excerpt: '', description: '' }, 
          errors: {} ,
          success_msg:successMessages,
          error_msg:errorMessages
        })
});

const createBlog = async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        const mappedErrors = errors.mapped();
        return res.render('admin/blog/new', {
            title: 'Add Blog',
            errors: mappedErrors,
            oldInput: {
                title: req.body.title,
                excerpt: req.body.excerpt,
                description: req.body.description
            },
        });
    }
    try {
        const blog = new Blog({
            ...req.body,
            image: req.file.filename
        });

        await blog.save();
        req.flash('success', 'The blog has been Added successfully.');
        res.redirect('/admin/blogs/add');
    } catch (err) {
        req.flash('error', 'An error occurred while Add the blog.');
        res.redirect(`/admin/blogs/add`);
    }
};

const editForm = (req, res) => {
    const successMessages = req.flash('success');
    const errorMessages = req.flash('error');
    Blog.findById(req.params.id)
        .then(blog => {
            if (!blog) {
                return res.status(404).send("Blog not found");
            }
            res.render('admin/blog/edit', {
                blog,
                title: 'Edit Blog',
                errors: {},
                oldInput: {
                    title: blog.title,
                    excerpt: blog.excerpt,
                    description: blog.description
                },
                success_msg:successMessages,
                error_msg:errorMessages
            });
        })
        .catch(err => {
            console.error(err);
            res.status(500).send("Server Error");
        });
};
const updateBlog = async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        const mappedErrors = errors.mapped();
        const blog = await Blog.findById(req.params.id);
        return res.render('admin/blog/edit', {
            blog,
            title: 'Edit Blog',
            errors: mappedErrors,
            oldInput: {
                title: req.body.title,
                excerpt: req.body.excerpt,
                description: req.body.description
            }
        });
    }

    try {
        const blog = await Blog.findById(req.params.id);
        if (!blog) return res.status(404).send('We Dont Found Your File');

        blog.title = req.body.title;
        blog.excerpt = req.body.excerpt;
        blog.description = req.body.description;

        if (req.file) {
            if (blog.image) {
                const oldImagePath = path.join(__dirname, '../public/uploads/', blog.image);
                if (fs.existsSync(oldImagePath)) fs.unlinkSync(oldImagePath);
            }
            blog.image = req.file.filename;
        }
        await blog.save();
        req.flash('success', 'The Blog has been Edited successfully.');
        res.redirect(`/admin/blogs/edit/${req.params.id}`);
    } catch (err) {
        req.flash('error', 'An error occurred while Edite the Blog.');
        res.redirect(`/admin/blogs/edit/${req.params.id}`);
    }
};


const deleteBlog = async (req, res) => {
    try {

        const blog = await Blog.findByIdAndDelete(req.params.id);

        if (!blog) return res.status(404).send('We Dont Founed Your Blog')

        const ImagePath = path.join(__dirname, '../public/uploads/', blog.image);

        if (fs.existsSync(ImagePath)) fs.unlinkSync(ImagePath);


        await Blog.findByIdAndDelete(req.params.id);

        res.redirect('/admin/blogs');
    } catch (err) {
        console.error(err);
        res.status(500).send('Error Server');
    }
};


// Web controllers

const blogs = (req, res) => {
    Blog.find().sort({ _id: -1 })
        .then(result => {
            res.render('web/blogs', { title: 'All Blogs', blogs: result, moment: moment });
        })
        .catch(err => {
            res.status(500).send("Not Find Your File");
        });
};


const homeblog = async (req, res) => {
    try {

        const blogs = await Blog.find().sort({ _id: -1 });

        const slides = await Slide.find().sort({ _id: -1 });

        res.render('web/home', { title: 'Home', blogs:blogs.slice(0,3), moment: moment, slides });

    } catch (err) {
        console.error(err);
        res.status(500).send("Not Find Your File");
    }
};

const singlepage = async (req, res) => {
  const blogId = req.params.id;

  if (!mongoose.Types.ObjectId.isValid(blogId)) {
    return res.status(400).send('Invalid blog ID');
  }

  try {
    const blog = await Blog.findById(blogId);
    if (!blog) return res.status(404).send('Blog not found');

    const comments = await Comment.find({ blog_id: blogId }).sort({ createdAt: -1 });

    res.render('web/singlepage', {
      blog,
      comments,
      title: blog.title,
      moment: moment
    });
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
};

const addComment = async (req, res) => {

  try {

    const blogId = req.params.id;
    const { name, email, comment } = req.body;

    await Comment.create({ name, email, comment, blog_id: blogId, createdAt: new Date() });

    res.redirect('/blogs/' + blogId);

  } catch (err) {

    console.error(err);
    res.status(500).send('Error Registering Comment');
    
  }
};

module.exports = {
    blogs,
    blog_index,
    editForm,
    updateBlog,
    deleteBlog,
    createForm,
    createBlog,
    homeblog,
    singlepage,
    addComment,
};
