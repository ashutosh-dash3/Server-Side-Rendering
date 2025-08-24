const mongoose = require('mongoose');
const UserSchema = new mongoose.Schema({
    name: {
        type: String,
        require: true
    },
    email: {
        type: String,
        require: true
    },
    password: {
        type: String,
        require: true
    },
    age: {
        type: Number,
        require: true
    },
    phone: {
        type: Number,
        require: true
    },
    gender: {
        type: String,
        require: true
    },
    role: {
        type: String,
        require: true
    }
})
const UserModel = mongoose.model('users', UserSchema);
module.exports = UserModel;