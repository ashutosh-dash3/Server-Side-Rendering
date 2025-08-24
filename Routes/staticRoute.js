const express = require('express');
const staticRouter = express.Router();
const userModel = require("../Models/UserModel");
const isAuthenticated = require("../middleware/verify");
const verifyAdmin = require('../middleware/adminrole');
const verifyUser = require('../middleware/userrole');

staticRouter.get('/', (req, res) => {
    return res.render('login');

})
staticRouter.get('/register', (req, res) => {
    return res.render('register');
})
staticRouter.get('/admin', [isAuthenticated,verifyAdmin], async (req, res) => {
    let user = await userModel.find({ 'role': 'user' })
    return res.render('admin', { users: user });
})
staticRouter.get('/user', [isAuthenticated,verifyUser], (req, res) => {
    return res.render('user');
})


module.exports = staticRouter;