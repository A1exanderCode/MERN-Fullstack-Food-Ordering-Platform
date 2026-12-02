import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    auth0Id: {
        type: String,
        required: true,
    },
    email: {
        type: String,
        required: true
    },
    name: {
        type: String
    },
    addressLine1: {
        type: String
    },
    city: {
        type: String
    },
    country: {
        type: String
    }
});

// Create a Mongoose model using the schema.
// This model allows us to interact with the "users" collection in MongoDB.
// But it does not establish a database connection or insert a user document.
const User = mongoose.model("User", userSchema);
export default User;