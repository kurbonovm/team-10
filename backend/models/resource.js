const mongoose = require('mongoose');
const str = { type: String }

const resourceSchema = mongoose.Schema({
    food: str,
    shelter: str,
    health: str,
    clothes: str
})

module.exports = mongoose.model('Resource', resourceSchema);
