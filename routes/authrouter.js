const express = require('express');

const authcontroller = require('../controller/authcontroller')
const authrouter = express.Router();




authrouter.get("/login" , authcontroller.getlogin);
authrouter.post("/login" , authcontroller.postlogin);
authrouter.get('/logout', authcontroller.logout)
authrouter.get('/signup', authcontroller.getsignup)
authrouter.post("/signup" , authcontroller.postsignup);


module.exports = authrouter;