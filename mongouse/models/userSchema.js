const mongoose = require('mongoose');
const { MdEmail } = require('react-icons/md');

const userSchema = new mongoose.Schema(
    { 
        name:String,
        Email: {type:String, required:true},
        password: {type:String, required:true},
    }
)

const User = mongoose.model("user", userSchema);
module.exports = User;
