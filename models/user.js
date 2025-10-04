const mongoose = require('mongoose');  // this will require the mongoose or import 

const userSchema = new mongoose.Schema({        // this will generate the userSchema variable in which it store the information about user
    name:String,
    email:String,
    password:String
});

const userModel = mongoose.model('user',userSchema);    // it will store the userSchema variable into userModel to export this


module.exports = userModel;