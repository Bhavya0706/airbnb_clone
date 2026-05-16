
const express = require('express');
const parser = require('body-parser');
const app = express();
const multer = require('multer'); // it is help to handle multiple part of form because file comes in multipart 


const userrouter = require('./routes/userrouter');
const {hostrouter} = require('./routes/hostrouter');
const authrouter = require('./routes/authrouter');


const path = require('path');
const rootdir = require('./utils/pathutils')
const db_path = "mongodb+srv://bhavya:bh%40vy%40@bhavya.g1kwbuj.mongodb.net/file_uploads_and_download?appName=bhavya";

const session = require('express-session');
const mongodbstore = require('connect-mongodb-session')(session);


 

app.set('view engine' , 'ejs');
app.set('views' , 'views');

const store = new mongodbstore({
    uri : db_path,
    collection : 'session'
})
function randomstring(number){
    const characters = 'qwertyuiopasdfghjklzxcvbnm'; //a-z
    let result = '';
    for(let i = 0; i < number; i++){
        result = result + characters.charAt(Math.floor(Math.random() * characters.length));
    } 
return result;
}

const storage = multer.diskStorage({
    destination : (req , file , cb ) => {

        cb(null , 'uploads/')

    },
    filename : (req, file , cb)=>{
        cb(null, randomstring(10) + '-' + file.originalname);

    }

})

function filefilter(req,file,cb){
    if(file.mimetype === 'image/jpg' ||file.mimetype === 'image/jpeg' ||file.mimetype === 'image/png'){
        cb(null,true);
    }
    else{
        cb(new Error("this file type is not alowed"),false)
    }

}




app.use(parser.urlencoded()); // can not handle multypart files 
app.use(multer({storage, fileFilter : filefilter }).single('photo')); // save the files at destination uploads
app.use(express.static(path.join(rootdir , 'public')));
app.use( '/uploads' ,express.static(path.join(rootdir , 'uploads')));


app.use(session ({
secret : 'suthar bhavya', //secret key used for encryption
resave : false , // resave save the data even if data not modified
saveUninitialized : true, //if session is not initialized than save
store: store
 
}))
app.use((req,res,next)=>{
    // console.log("collected cookies" , req.get('Cookie'));
    // req.isloggedin = req.get('Cookie') ? req.get('Cookie').split('=')[1] === 'true' : 'false';
    req.isloggedin = req.session.isloggedin;  // this m,iddelware is just storing the session value as a request.isloggedin
    //  we can directly chnage the req.isloggedin to req.session.loggedin and tha delete this middelware

    next();
})
app.use(authrouter);
app.use('/host', (req,res,next) =>{
    if(req.isloggedin){
          next();
    }else{
        res.redirect('/login');
    }
})
app.use('/user', (req,res,next) =>{
    if(req.isloggedin){
          next();
    }else{
        res.redirect('/login');
    }
})
app.use(userrouter);
app.use(hostrouter);

const {E404} = require('./controller/errorcontroller');

const { default: mongoose } = require('mongoose');
app.use(E404);

let port = 3002;

mongoose.connect(db_path).then(()=>{

    console.log("connected to mongo")
 
    app.listen( port,() =>{
        console.log(`http://localhost:${port}`)
       
    })
}).catch(err =>{
console.log("error in connecting mongoose",err);
}); 