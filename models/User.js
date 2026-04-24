const {Schema, model} = require('mongoose');

const User = new Schema({
    username: {type: String, unique: true, required: true},
    password: {type: String, required: true},
    roles: [{type: String, default: "USER"}] // Роли ["ADMIN", "USER"]
});

module.exports = model('User', User);