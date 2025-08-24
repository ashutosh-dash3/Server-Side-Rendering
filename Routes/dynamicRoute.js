const express = require('express');
const dynamicRouter = express.Router();
const isAuthenticated=require('../middleware/verify');
const UserController = require('../Controllers/UserController')
const verifyAdmin=require('../middleware/adminrole')
const verifyUser=require('../middleware/userrole')
dynamicRouter.post('/register', UserController.register);
dynamicRouter.post('/login', UserController.login);
dynamicRouter.get('/delete/:id',[isAuthenticated,verifyAdmin], UserController.delete);
dynamicRouter.get('/edit/:id',[isAuthenticated,verifyAdmin], UserController.edit);
dynamicRouter.post('/update',[isAuthenticated,verifyAdmin], UserController.update);
module.exports = dynamicRouter;