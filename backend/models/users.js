const mongoose = require('mongoose');
const strReq = { type: String, require: true };
const str = { type: String }

const userSchema = mongoose.Schema({
    username: strReq,
    email: str,
    password: strReq,
    Fname: str,
    Lname: str,
    location: str,
    userType: str
})

module.exports = mongoose.model('User', userSchema);
