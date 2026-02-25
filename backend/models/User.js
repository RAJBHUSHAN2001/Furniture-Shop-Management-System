const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema({
    name: String,
    email: String,
    password: String,
    contact: Number,
    addresses: [{
        street: String,
        city: String,
        state: String,
        zipCode: String,
        country: String
    }],
    address: String, // String representation used by frontend Register
    orders: [{ type: mongoose.Schema.Types.ObjectId, ref: "Order" }],
    image: String,
});

const User = mongoose.model("User", UserSchema);
module.exports = User;
