const express = require('express');

const hostrouter = express.Router();

const hostcontroller = require('../controller/hostcontroller');



hostrouter.get("/host/submit-details" , hostcontroller.gett);
hostrouter.post("/host/submit-details" , hostcontroller.postt);
hostrouter.get("/host/host-home" , hostcontroller.hosthome);
hostrouter.get("/host/edithome/:homeid" , hostcontroller.edithome);
hostrouter.post("/host/edithome" , hostcontroller.postedithome);
hostrouter.post("/host/delete-home/:homeid" , hostcontroller.postdeletehome);



 

exports.hostrouter = hostrouter;
