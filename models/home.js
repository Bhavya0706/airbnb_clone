const { ObjectId } = require('mongodb');
const mongoose = require('mongoose');
 

const homeschema = mongoose.Schema({
housename :  {type: String , required:true},
price: {type: String , required:true},
location: {type: String , required:true},
ratings: {type: String , required:true},
photo: String,
description:String,



})
// it is a prehook middeleware which awake when homeschema uses findoneanddelete and findbyidanddelete then
// getquery get the id of that object when we uses findoneanddelete
// then it delete also from the favourites
// so now we when delete data only from homes it will got delete from the favourites



// homeschema.pre('findOneAndDelete', async function(next){
//     const homeid = this.getQuery()._id;
//     console.log("in hook", homeid);
//     await FAVOURITES.deleteMany({houseid : homeid}).then(()=>{
//         console.log("after deleting from the favoutites");
//         next();
//     }).catch(err =>{
//         console.log("error in the prehook middelware while deleting the favourite home",err);
//     })
   
// })


module.exports = mongoose.model('HOME', homeschema); //this will make home model with homeschema which we can use anywhere like home class and there is predefine methods
//here we have given a name HOME  but mongodb convert it inot lowercase and plural means homes that's why in database document name is homes 


