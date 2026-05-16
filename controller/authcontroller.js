const { check, validationResult } = require("express-validator");
const USER = require("../models/user");
const bcrypt = require('bcryptjs');


exports.getlogin = (req,res,next) =>{
    res.render('auth/login.ejs' , {valerr: false, main_title : "login"  , isloggedin : false , oldinput: {email : ''} , user : {}});
}
exports.postlogin = async (req,res,next) =>{
    // console.log(req.body);
    // req.isloggedin = true; // this will not reach to another request to server
    // res.cookie("isloggedin", true); // used for setting the cookie 
    const {email , password} = req.body;
    const user = await USER.findOne({email});
    
    if(!user){
       return res.status(422).render('auth/login' , {valerr: true, main_title : "login" , isloggedin : false , errors : ['user not found'],  oldinput:{email}, user : {} });

    }
const ismatch = await bcrypt.compare(password,user.password);
if(!ismatch){
    console.log("password do not matches");
    return res.status(422).render('auth/login', {valerr : true ,main_title: "login" , isloggedin: false ,  errors : ['incorrect password'] , oldinput : {email} , user : {}})
}

        req.session.isloggedin = true;
        req.session.user = {
            _id: user._id.toString(),
            firstname: user.firstname,
            email: user.email,
            usertype: user.usertype
        };
        await req.session.save();
        res.redirect('/');
    
}
exports.logout = (req,res,next) => {
    // res.cookie('isloggedin' , false);
    req.session.destroy(()=>{

        res.redirect('/login');
    })
}
exports.getsignup = (req,res,next) =>{
    res.render('auth/signup.ejs' , { valerr: false ,main_title : 'signup' , isloggedin : req.isloggedin , errors:[] , oldinput: {firstname : '' , lastname: '' ,email:'',usertype:''}, user : {}});
}

exports.postsignup = [
  
    check('firstname')  // this check function come under the express-validator
    .notEmpty()
    .withMessage("first name is required")
    .trim()
    .isLength({min : 3})
    .withMessage("length of the name should be minimum 3")
    .matches(/^[a-zA-Z\s]+$/)
    .withMessage("firstname can only contain latters"),

    check('lastname')
    .matches(/^[a-zA-Z\s]*$/)
    .withMessage("first can only contain latters"),

    check('email')
    .isEmail()
    .withMessage('please enter valid email')
    .normalizeEmail(),

    check('password')
    .notEmpty()
    .withMessage("please enter your password")
    .isLength({min: 8})
    .withMessage("password must contain 8 words")
    .matches(/[a-z]/)
    .withMessage("password must contain small latters")
    .matches(/[A-Z]/)
    .withMessage("password must contain capital latters")
    .matches(/[0-9]/)
    .withMessage("password must contain numbers")
    .matches(/[!@#$%^&*()?~]/)
    .withMessage("password must contain one special charachter")
    .trim(),

    check('repassword')
    .trim()
    .custom((value , {req})=>{
        if(value != req.body.password){
            throw new Error("password do not match")
        }
return true;
    }),




    check('usertype')
    .notEmpty()
    .isIn(['guest' , 'host'])
    .withMessage("invalid user type"),

// if there was an checkbox
    // check('checkbox')
    // .notEmpty()
    // .withMessage("please accept terms and condition")
    // .custom((value)=>{
    //     if(value != 'on'){
    //         throw new Error("please accept terms and condition")
    //     }else{
    //         return true;
    //     }

    // }),
    (req,res,next) =>{ 
         
        const {firstname , lastname ,email,password,usertype} = req.body;
        console.log(req.body);
        const error = validationResult(req);
        if(!error.isEmpty()){
            console.log("error in validation")
            return res.status(422).render('auth/signup' , {valerr : true, main_title : "signup" , isloggedin : false , errors : error.array().map(err => err.msg),  oldinput:{firstname , lastname ,email,usertype} , user : {}});
        }

        bcrypt.hash(password , 12).then(hashedpassword =>{
                    
            const user = new USER({firstname,lastname,email,password : hashedpassword,usertype});
            return user.save();
        })
        .then(()=>{
            res.redirect('/login');
        }).catch(err =>{
            console.log("error in saving the user");
            if(err.code == 11000){
              return  res.status(422).render('auth/signup' , {valerr : true, main_title : "signup" , isloggedin : false , errors : ['the email is already registered'],  oldinput:{firstname , lastname ,email,usertype} , user : {}});

            }
            res.status(422).render('auth/signup' , {valerr : true, main_title : "signup" , isloggedin : false , errors : ['something went wrong while adding user'],  oldinput:{firstname , lastname ,email,usertype} , user : {}});

        })
    }

];