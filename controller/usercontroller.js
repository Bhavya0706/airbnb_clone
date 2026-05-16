



const HOME = require('../models/home');
const USER = require('../models/user');


index = (req,res,next)=>{

 HOME.find().then(registered_homes=>{
    res.render('store/index' , {bhavya_homes : registered_homes , main_title : "index" , isloggedin : req.isloggedin, user : req.session.user});
 });
 

}

exports.home = (req,res,next)=>{
    HOME.find().then(registered_homes =>{
        res.render('store/home-list' , {bhavya_homes : registered_homes , main_title : "home" , isloggedin : req.isloggedin, user : req.session.user});
    });
}

exports.bookings = (req,res,next)=>{
    res.render('store/bookings' , {main_title : "bookings" , isloggedin : req.isloggedin, user : req.session.user});
}

exports.favorites = async (req,res,next)=>{


    // here you are fatching all homes in case of many homes it can take too much time 
        // FAVOURITES.find().then(favourites=>{
        //     favourites = favourites.map(fav => fav.houseid.toString());
        //     HOME.find().then(homes =>{
        //         const favourite_homes = homes.filter((home) => favourites.includes(home._id.toString()));
                
                //here u do not have to fatch all homes 


                // FAVOURITES.find().populate('houseid').then( favourites =>{ //here populate find the house from the
                                                                        //  object id of the refernce(homes) which is given in
                                                                         // the favourite module than it will give the all homes which are in matching to the id home homes with house id
                // const favourite_homes = favourites.map((fav) => fav.houseid); // looping throut the wholw houseid object because it is not just id now it is object ex.     houseid {  object id: matched favourite id ;    name : xyz ; price:.........} because of populated stuff
                                                                                //  .find() → gets favourites
                                                                              // .populate() → replaces ID with full document
                                                                               // .map() → extracts only needed data
                // res.render('store/favorite-list' , {bhavya_homes : favourite_homes , main_title : "favourites" , isloggedin : req.isloggedin, user : req.session.user});


// FAVOURITES ARE INDIVIDUAL TO USER SO NOW WE HAVE MADE FAVOURITES ARRAY IN THE USER.JS SO WE WILL STORE INDIVIDUAL FAVOURITE ID OF THE ALL USERS

const userid = req.session.user._id;
const user = await USER.findById(userid).populate('favourites'); 
res.render('store/favorite-list' , {bhavya_homes : user.favourites , main_title : "favourites" , isloggedin : req.isloggedin, user : req.session.user});












            }






           

    

exports.postfavorites = async (req,res,next) =>{
    
 const fav_id = req.body.id;
// FAVOURITES.findOne({houseid : fav_id}).then(fav =>{
//     if(fav){
//         console.log("homw is already in favourites");
//         res.redirect('/user/favourites');
//     }else{
//        const  newfav = new FAVOURITES({houseid : fav_id});
//         newfav.save().then(result =>{
//             console.log(result);
                
//             }).then(()=>{            res.redirect('/user/favourites');

//             }).catch(err =>{  
//                 console.log('error in adding the home in favopurites', err);
//     });

// }}).catch(err =>{console.log("error in finding your id in the database",err)})



// AFTER ADDING FAVOURITES ARRAY IN USER 

const userid = req.session.user._id;
const user = await USER.findById(userid);
if(!user.favourites.includes(fav_id)){
    user.favourites.push(fav_id);
    await user.save();
}
res.redirect('/user/favourites');
     
}




exports.postremovefavorites = async(req,res,next)=>{    
 const fav_id = req.params.homeid;


//  console.log(fav_id);
//  FAVOURITES.findOneAndDelete({houseid : fav_id}).then(()=>{
//     res.redirect('/user/favourites')
//  }).catch(err =>{
//     console.log("error in deleting from favourites");
//     res.redirect('/user/favourites')
//  })
 
// AFTER ADDING FAVOURITE ARRAY IN USER MODEL 
const userid = req.session.user._id;
const user = await USER.findById(userid);

if(user.favourites.includes(fav_id)){
    user.favourites = user.favourites.filter(fav => fav != fav_id);
    await user.save();
}

res.redirect('/user/favourites');
    
}
exports.home_details = (req,res,next)=>{
    const id = req.params.Dynamic_home_id;

   HOME.findById(id).then(home=> {

    res.render('store/home-detail' , {home : home ,main_title : "home" , isloggedin : req.isloggedin, user : req.session.user});
   })
        
  

}

exports.index = index;
