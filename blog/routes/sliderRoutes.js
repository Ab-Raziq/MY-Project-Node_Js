const express = require('express');
const sliderRouter = express.Router();
const sliderController = require('../controllers/slideController');

const slide = require('../config/slide');

const slideValidation = require('../validation/slideValidation');
sliderRouter.get('/', sliderController.slide_index);  


sliderRouter.get('/add', sliderController.createslideForm);
sliderRouter.post('/add', slide.single('image'), slideValidation ,sliderController.createslide);

sliderRouter.get('/edit/:id', sliderController.editFormSlide);
sliderRouter.post('/edit/:id', slide.single('image'), slideValidation , sliderController.updateSlide);

sliderRouter.get('/delete/:id', sliderController.deleteSlide);

sliderRouter.get('/:id', sliderController.singleSlideDetail);
sliderRouter.post('/:id/comments', sliderController.addCommentslide);

module.exports = sliderRouter;