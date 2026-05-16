
 
const HOME = require("../models/home");
const fs = require('fs')

const postt =  (req,res,next)=>{
  const {homename , homeprice , location, ratings , description} = req.body; // that are the names which are given in form
 if(!req.file){
  console.log("no image found");
 return res.redirect('/host/submit-details');
 }
 
  const photo = req.file.path;
  const home = new HOME({housename : homename , price : homeprice , location ,photo, ratings , description});
    home.save().then(()=>{
      // console.log('home saved successfully');
      res.redirect('/host/host-home');
    })
   
  
    }
exports.postedithome =  (req,res,next)=>{
    const {id,  homename , homeprice , location , ratings , description} = req.body;

     HOME.findById(id).then(home =>{
      home.housename = homename;
      home.price = homeprice;
      home.location = location;
      home.ratings = ratings;
      home.description = description;

if(req.file){
fs.unlink(home.photo , (err) =>{
  console.log("error while deletig old photo")
})


  home.photo = req.file.path;
}

      home.save().then( (result) =>{
        console.log("home edited", result);
      })
      res.redirect('/host/host-home');
     }).catch(err =>{ console.log('error in editing home')});
   

  
    }

exports.postdeletehome =  (req,res,next)=>{
  const homeid = req.params.homeid;
 
  HOME.findByIdAndDelete(homeid).then(() => {
    res.redirect('/host/host-home');
  }).catch(error=>{
    console.log("error in deleting homes from the main database",error);
  })
 
  
    }

    const gett = (req,res,next)=>{
        res.render('host/edit-home.ejs' , {main_title : "Registration" , editing : false , isloggedin : req.isloggedin , user : req.session.user});
    }
    exports.edithome = (req,res,next)=>{
      const homeid = req.params.homeid;
      const editing = req.query.editing === 'true'; 
     
      HOME.findById(homeid).then(home => {  // findbyid has the same name in the mongoose for the finding one id (findById -> findById)
        if(!home){
          console.log("home not found for editing");
          return res.redirect("/host/host-home");
        }
        res.render('host/edit-home.ejs' , {home:home , main_title : "hosthome" , editing : editing , isloggedin : req.isloggedin, user : req.session.user});
      })
    }

    
exports.hosthome = (req,res,next)=>{
  HOME.find().then(registered_homes=>{    //this find is used in the option of fatchall (defined in mongoose : predefine )

    res.render('host/hosthome-list' , {bhavya_homes : registered_homes, main_title : "hosthome" , isloggedin : req.isloggedin, user : req.session.user});
  });
}

    exports.postt = postt;
    exports.gett = gett;