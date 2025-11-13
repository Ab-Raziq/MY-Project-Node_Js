const mongoose = require('mongoose');

const blogCommentSchema = new mongoose.Schema({
    name: String,
    email: String,
    comment: String,
    blog_id: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Blog'
    },
}, {
    timestamps: true,
});


const BlogComment = mongoose.models.BlogComment || mongoose.model('BlogComment', blogCommentSchema);
module.exports = BlogComment;