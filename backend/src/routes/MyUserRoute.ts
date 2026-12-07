import express from "express";
import MyUserController from "../controllers/MyUserController";
import { jwtCheck } from "../middleware/auth";

const router = express.Router();

// It's going to pass the request to designated controller, and createCurrentUser function is going to handle the business logic
// express.Router() creates a new Express Router object, which is assigned to a variable called router
// Register a routing path
// Add jwtCheck, so we created an authenticated backend endpoint
router.post("/", jwtCheck, MyUserController.createCurrentUser); 

export default router;