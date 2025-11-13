const mongoose = require('mongoose');
const blogSchema= new mongoose.Schema({
    title:String,
    snippet:String,
    body:String
})
const Blog= mongoose.model('blog',blogSchema);
module.exports=Blog;