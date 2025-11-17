import mongoose from "mongoose";

const assetSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },

    type: {
        type: String,
        required: true
    },

    serialNumber: {
        type: String,
        required: true,
        unique: true
    },

    purchaseDate: {
        type: Date,
        default: Date.now
    },

    status: {
        type: String,
        enum: ["available", "assigned", "damaged", "lost"],
        default: "available"
    },

    assignedTo: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        default: null
    }
});

export const Asset = mongoose.model("Asset", assetSchema);
