import mongoose from "mongoose";

const businessSchema = new mongoose.Schema(
    {
        businessType: {
            type: String,
            required: true,
            trim: true
        },
        location: {
            type: String,
            required: true,
            trim: true
        },
        budget: {
            type: Number,
            required: true,
            min: 1
        },
        targetCustomers: {
            type: String,
            required: true,
            trim: true
        }
    },
    {
        timestamps: true
    }
);

const Business = mongoose.model("Business", businessSchema);

export default Business;