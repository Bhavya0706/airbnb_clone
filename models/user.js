 
const mongoose = require('mongoose');
 

const userschema = mongoose.Schema({
firstname :  {type: String , required: [true , 'first name is required']},
lastname: String,
email: {type: String , required:true , unique:true},
password: {type: String , required:true},
usertype: {type: String, enum:['guest' , 'host'] , default: 'guest'},
favourites : [{type : mongoose.Schema.Types.ObjectId , ref : 'HOME'}]
})


module.exports = mongoose.model('USER', userschema); 


