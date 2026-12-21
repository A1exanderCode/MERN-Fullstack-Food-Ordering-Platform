import { Request, Response } from "express";
import Restaurant from "../models/restaurant";
import cloudinary from "cloudinary";
import mongoose from "mongoose";

const createMyRestaurant = async (req: Request, res: Response) => {
    try {
        // const existingRestaurant = await Restaurant.find({ user: req.userId });

        const {
            restaurantName,
            city,
            country,
            deliveryPrice,
            estimatedDeliveryTime,
        } = req.body;
        
        // Multipart form data may contain JSON strings
        let cuisines;
        let menuItems;

        try {
            cuisines = typeof req.body.cuisines === "string"
                ? JSON.parse(req.body.cuisines) // multipart/form-data
                : req.body.cuisines; // application/json

            menuItems = typeof req.body.menuItems === "string"
                ? JSON.parse(req.body.menuItems) // multipart/form-data
                : req.body.menuItems; // application/json
            // Because browser FormData fields accept strings or binary objects such as files, 
            // we can serialize complex data using JSON.stringify() before submitting it.
            // cuisines and menuItems are now strings containing JSON, rather than actual arrays.
        } catch {
            res.status(400).json({
                message: "Invalid cuisines or menu items"
            });
            return;
        }

        if (
            !Array.isArray(cuisines) ||
            !Array.isArray(menuItems)
        ) {
            res.status(400).json({
                message: "Cuisines and menuItems must be arrays"
            });
            return;
        }

        const image = req.file as Express.Multer.File;
        const base64Image = Buffer.from(image.buffer).toString("base64");
        const dataURI = `data:${image.mimetype};base64,${base64Image}`;

        const uploadResponse = await cloudinary.v2.uploader.upload(
            dataURI,
            {resource_type: "image"}
        );
        
        // creates an in-memory Mongoose document
        const restaurant = new Restaurant({
            user: new mongoose.Types.ObjectId(req.userId), // req.userId,
            restaurantName,
            city,
            country,
            deliveryPrice,
            estimatedDeliveryTime,
            cuisines,
            menuItems,
            imageUrl: uploadResponse.secure_url,
            lastUpdated: new Date()
        });

        await restaurant.save();

        res.status(201).send(restaurant);


    } catch(error){
        console.log(error);
        res.status(500).json({ message: "Something went wrong." });
    }
}

export default {
    createMyRestaurant,
}