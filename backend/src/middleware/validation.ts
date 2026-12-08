import { body, validationResult } from "express-validator";
import { Request, Response, NextFunction } from "express";

const handleValidationErrors = (req: Request, res: Response, next: NextFunction) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }
    next();
};

// We are going to add this validation as a middleware to the routes
// By defining an array, we can add multiple individual validation rules using one variable
export const validateMyUserRequest = [
    body("name").isString().notEmpty().withMessage("Name is required and must be a string"),
    body("addressLine1").isString().notEmpty().withMessage("Address Line 1 is required and must be a string"),
    body("city").isString().notEmpty().withMessage("City is required and must be a string"),
    body("country").isString().notEmpty().withMessage("Country is required and must be a string"),
    handleValidationErrors,
];