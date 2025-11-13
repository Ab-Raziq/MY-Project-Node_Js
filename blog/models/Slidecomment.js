const mongoose = require('mongoose');

const slideCommentSchema = new mongoose.Schema({
    name: String,
    email: String,
    comment: String,
    slide_id: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Slide'
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

const slidecomment = mongoose.models.Slidecomment || mongoose.model('Slidecomment', slideCommentSchema);
module.exports = slidecomment;