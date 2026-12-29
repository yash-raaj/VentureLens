import Business from "../models/business.model.js";

export const createBusiness = async (req, res) => {
    try {
        const business = await Business.create(req.body);

        res.status(201).json({
            success: true,
            message: "Business idea created successfully",
            data: business
        });

    } catch (error) {
        res.status(error.name === "ValidationError" ? 400 : 500).json({
            success: false,
            message: error.message
        });
    }
};