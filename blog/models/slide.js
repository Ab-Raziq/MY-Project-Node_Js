const mongoose = require('mongoose');

const slideSchema = new mongoose.Schema({
    title: String,
    text: String,
    image: String
})
module.exports = mongoose.model('Slide', slideSchema);