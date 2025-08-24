const express = require('express');
const app = express();
const path = require('path');
const staticRouter = require('./Routes/staticRoute')
const dynamicRouter = require('./Routes/dynamicRoute')
const session = require('express-session')
const { connectMongoDB } = require('./connection');
connectMongoDB('mongodb://127.0.0.1:27017/ssr');
const port = 8000;
app.use(express.urlencoded({ extended: false }))
app.use(express.json());
app.use(session({
    secret: 'my_ssr_app',
    resave: false,
    saveUninitialized: false
}))
app.set('view engine', 'ejs');
app.set('views', path.resolve('./Views'));
app.use('/', staticRouter);
app.use('/api', dynamicRouter);

app.listen(port, () => {
    console.log(`Server is running on the port ${8000}`);

})