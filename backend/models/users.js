const mongoose = require('mongoose');
const strReq = { type: String, require: true };
const str = { type: String }

const userSchema = mongoose.Schema({
    username: strReq,
    email: strReq,
    password: strReq,
    Fname: str,
    Lname: str,
    location: str,
    advocate: str
})

module.exports = mongoose.model('User', userSchema);
