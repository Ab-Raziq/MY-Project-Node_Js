// Import Express
const express = require('express');
const session = require('express-session');
const flash = require('connect-flash');

const app = express();

// Get form inputs
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

const bodyParser = require('body-parser');
app.use(bodyParser.urlencoded({ extended: false }));



app.use(session({
  secret: 'blog_web_secret_key',
  resave: false,
  saveUninitialized: true
}));

// Flash middleware
app.use(flash());

app.use((req, res, next) => {
  res.locals.user = req.session.user;

  res.locals.success_msg = req.flash('success_msg');
  res.locals.error_msg = req.flash('error_msg');
  
  next();
});

const cookieParser = require('cookie-parser');
app.use(cookieParser());

//Middleware
const isAuthenticated = require('./middlewares/auth');

// Import path
const path = require('path');

// Import db
require('./config/db');

// Which folder should be view
app.set('views', path.join(__dirname, 'views'));

// set view Engine to ejs
app.set('view engine', 'ejs');

// set public folder 
app.use(express.static(path.join(__dirname, 'public')));

// Import blog routes
const signupRoutes = require('./routes/signupRoutes');

const loginRouter = require('./routes/loginRoutes')

const blog_routes = require('./routes/blogRoutes');

const blog_web_routes = require('./routes/blogWebRoutes');

const slider_routes = require('./routes/sliderRoutes');
const userRouter = require('./routes/usersRoutes');


// Blog routs

app.use('/signup', signupRoutes);

app.use('/auth', loginRouter);


app.use('/blogs', blog_web_routes);
app.use('/slides', isAuthenticated, slider_routes);

app.use('/admin/blogs', isAuthenticated, blog_routes);
app.use('/admin/slides', isAuthenticated, slider_routes);
app.use('/admin/users', isAuthenticated, userRouter);



app.use('/', blog_web_routes);


app.use((req, res, next) => {
  res.render('404', { title: 'Not Found' })
});

const port = 5000;

app.listen(port, () => {
  console.log(`server runing in ${port}`)
});



