const Blog = require('../models/blog');
const fs = require('fs');
const Comment = require('../models/slidecomment');
const { validationResult } = require('express-validator');

const path = require('path');

// format date
const moment = require("moment");

const Slide = require('../models/slide');



// slide controllers

const slide_index = (req, res) => {
    Slide.find().sort({ _id: -1 })
        .then(result => 
        {
            res.render('admin/slide/slides', { title: 'All Slides', slides: result });
        })
        .catch(err => {
            res.status(500).send("Not Find Your Slide");
        });
};  

const createslideForm = (req, res) => {
  const successMessages = req.flash('success');
  const errorMessages = req.flash('error');

  res.render('admin/slide/newslide', {
    title: 'Add Slide',
    oldInput: {
      title: '',
      text: ''
    },
    errors: {},
    success_msg: successMessages, 
    error_msg: errorMessages
  });
};
const createslide = async (req, res) => {
  const errors = require('express-validator').validationResult(req);

  if (!errors.isEmpty()) {
    return res.render('admin/slide/newslide', {
      title: 'Add Slide',
      errors: errors.mapped(),
      oldInput: {
        title: req.body.title,
        text: req.body.text
      },
    });
  }

  const filename = req.file ? req.file.filename : '';

  try {
    const newSlide = new Slide({
      title: req.body.title,
      text: req.body.text,
      image: filename
    });
    await newSlide.save();
    req.flash('success', 'The Slide has been added successfully.');
     return res.redirect('/admin/slides/add');
  } catch (err) {
    console.error(err);
    req.flash('error', 'An error occurred while adding the slide.');
    res.redirect('/admin/slides/add');
  }
};

const editFormSlide = (req, res) => {
  const successMessages =req.flash('success')
  const errorMessages = req.flash('error')
    Slide.findById(req.params.id)
        .then(slide => {
            if (!slide) {
                return res.status(404).send("Slide not found");
            }
            res.render('admin/slide/editslide', {
                slide,
                title: 'Edit Slide',
                errors: {},
                oldInput: {
                    title: slide.title,
                    text: slide.text
                },
                success_msg: successMessages, 
                error_msg: errorMessages
            });
        })
        .catch(err => {
            res.status(500).send("Not Found Your Slide");
        });
};

const updateSlide = async (req, res) => {
    const errors = require('express-validator').validationResult(req);
    const slideId = req.params.id;

    const slide = await Slide.findById(slideId);

    if (!slide) {
        return res.status(404).send('We Did Not Find Your Slide');
    }

    if (!errors.isEmpty()) {
        return res.render('admin/slide/editslide', {
            title: 'Edit Slide',
            errors: errors.mapped(),
            oldInput: {
                title: req.body.title,
                text: req.body.text
            },
            slide: slide
        });
    }

    try {
      
        slide.title = req.body.title;
        slide.text = req.body.text;

        if (req.file) {
          
            if (slide.image) {
                const oldImagePath = path.join(__dirname, '../public/home-image/', slide.image);
                if (fs.existsSync(oldImagePath)) fs.unlinkSync(oldImagePath);
            }
            slide.image = req.file.filename;
        }

        await slide.save();
        req.flash('success', 'The Slide has been edited successfully.');
        res.redirect(`/admin/slides/edit/${req.params.id}`);
    } catch (err) {
        req.flash('error', 'An error occurred while editing the slide.');
        res.redirect(`/admin/slides/edit/${req.params.id}`)
    }
};


const deleteSlide = async (req, res) => {
    try {
        const slide = await Slide.findByIdAndDelete(req.params.id);
        if (!slide) return res.status(404).send('We Dont Founed Your Slide')

            const ImagePath = path.join(__dirname, '../public/slide/', slide.image);
            if (fs.existsSync(ImagePath)) fs.unlinkSync(ImagePath);
       
            await Slide.findByIdAndDelete(req.params.id);
        res.redirect('/admin/slides');
    } catch (err) {
        console.error(err);
        res.status(500).send('Error Server');
    }
};

const singleSlideDetail = async (req, res) => {
  const slideId = req.params.id;
  try {
    const slide = await Slide.findById(slideId);
    if (!slide) return res.status(404).send('slide dont found');

    const comments = await Comment.find({ slide_id:slideId }).sort({ createdAt: -1 });

    res.render('web/single-slide-detail', { title: slide.title, slide, comments , moment:moment });

    } 
  catch (err) {
    res.status(500).send('Error found slide');
  }
};

const addCommentslide = async (req,res)=>{
    try{
        const slideId = req.params.id;
        const{name,email,comment}=req.body;
        await Comment.create({name, email, comment, slide_id: slideId, createdAt: new Date() });

        res.redirect('/slides'+slideId)
    }catch (err) {
      res.status(500).send('Error Registering Comment');
    }  
};

//slide controllers

module.exports = {
    slide_index,
    createslideForm,
    createslide,
    editFormSlide,
    updateSlide,
    deleteSlide,
    singleSlideDetail,
    addCommentslide
};
