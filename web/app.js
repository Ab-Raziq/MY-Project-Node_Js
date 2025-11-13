
const express = require('express');
const app = express();
const fs = require('fs');
const path = require('path');
const mongoose =require('mongoose')
const Blog =require('./models/blog');
const accounts =require('./models/accounts');


app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

app.get('/', (req, res) => {
    fs.readFile(path.join(__dirname, 'users.json'), 'utf-8', (err, data) => {

        if (err) {
            return res.status(500).send("We Not Funded Your File");
        }

        const users = JSON.parse(data);

        const title = "Students lists"
        res.render('table', { users, title });

    });
});

app.get('/about', (req, res) => {
    res.render('about', { title: "About Us" });
});

app.get('/contact', (req, res) => {
    res.render('contact', { title: "Contact Us" });
});

mongoose.connect('mongodb://localhost:27017/node-tuts')
.catch(err =>{
    console.log("I Dont Find Your Mongo Web Server")
})


app.get('/blogs', (req, res) => {
   Blog.find()
   .then(result => {
    res.render('blogs', {title:'All Blogs',blogs:result})
   }).catch(err => {
    res.status(500).send("Not Find Your File")
   })
});

app.get('/accounts', (req, res) => {
    const title="List Of Accounts"
   res.render('accounts',{accounts, title});
});

const port = 5000;

app.listen(port, () => {
    console.log(`server runing in ${port}`)
});

