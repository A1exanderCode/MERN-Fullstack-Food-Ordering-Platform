import { Request, Response } from "express";
import User from "../models/user";

const createCurrentUser = async (req: Request, res: Response) => {
    // 1. Before creating a user, we should check if the user exists
    // 2. Create the user if it doesn't exist
    // 3. Return the user object to the calling client

    try{
        const { auth0Id } = req.body;
        const existingUser = await User.findOne({ auth0Id });
        if(existingUser){
            return res.status(200).send();
        }
        const newUser = new User(req.body);
        await newUser.save();
        res.status(201).json(newUser.toObject());
    } catch(error) {
        // Error log, because we want to see what want wrong
        console.log(error);
        // We won't pass the error info back to the frontend, because we don't want to expose sensitive info like database and queries, so just pass a generic error to the calling client 
        res.status(500).json({ message: "Error creating new user" })
    }
};

const updateCurrentUser = async (req: Request, res: Response) => {
    try {
        const { name, addressLine1, country, city } = req.body;
        const user = await User.findById(req.userId);

        if(!user) {
            return res.status(404).json({ message: "User not found" });
        }

        user.name = name;
        user.addressLine1 = addressLine1;
        user.country = country;
        user.city = city;

        await user.save();
        res.send(user);
        // res.json(user.toObject());
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Error updating user" });
    }
}

const getCurrentUser = async (req: Request, res: Response) => {
    try {
        const currentUser = await User.findOne({ _id: req.userId });
        if(!currentUser){
            return res.status(404).json({ message: "User not found" });
        }
        res.json(currentUser);
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Something went wrong" });
    }
}

export default { 
    createCurrentUser,
    updateCurrentUser,
    getCurrentUser
};