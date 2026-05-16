const express = require('express');
const {index} = require('../controller/usercontroller');
const usercontroller = require('../controller/usercontroller')
const userrouter = express.Router();




userrouter.get("/" , index);
userrouter.get("/user/bookings" , usercontroller.bookings);
userrouter.get("/user/home-list" , usercontroller.home);
userrouter.get("/user/favourites" , usercontroller.favorites);
userrouter.post("/user/favourites" , usercontroller.postfavorites);
userrouter.get("/user/home-list/:Dynamic_home_id" , usercontroller.home_details);
userrouter.post("/user/favourites/:homeid" , usercontroller.postremovefavorites);

module.exports = userrouter;