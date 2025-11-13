const mongoose = require('mongoose');

const blogSchema = new mongoose.Schema({
    title: String,
    excerpt: String,
    description: String,
    visits: Number,
    image: String,
},
    {
        timestamps: true, 
    });

const Blog = mongoose.model('blog', blogSchema);

module.exports = Blog;