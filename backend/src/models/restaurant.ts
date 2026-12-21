import mongoose from "mongoose"

// This will create a separate schema for the menuItem, but it will be embedded in the resaturant schema
const menuItemSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    price: {
        type: Number,
        required: true
    }
})

const restaurantSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
        index: true
    },
    restaurantName: {
        type: String,
        required: true
    },
    city: {
        type: String,
        required: true
    },
    country: {
        type: String,
        required: true
    },
    deliveryPrice: {
        type: Number,
        required: true
    },
    estimatedDeliveryTime: {
        type: Number,
        required: true
    },
    cuisines: [{
        type: String,
        required: true
    }],
    menuItems: [menuItemSchema],
    // the URL we get back from Cloudinary where we upload the image for the restaurant in the request
    // We are not storing the image in the database, but the URL to host the image on Cloudinary
    imageUrl: {
        type: String,
        required: true
    },
    lastUpdated: {
        type: Date,
        required: true
    }
});

const Restaurant = mongoose.model("Restaurant", restaurantSchema);
export default Restaurant;