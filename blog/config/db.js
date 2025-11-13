// Import mangoose
const mangoose = require('mongoose');

// Create Connection
mangoose.connect('mongodb://localhost:27017/blogs')
    .then(() => {
        console.log("Connected to db");
    })
    .catch(err => {
        console.log("Not connected " + err);
    });