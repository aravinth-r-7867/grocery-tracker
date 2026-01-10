import mongoose from "mongoose";

const groceryListSchema = new mongoose.Schema({
    date: {
        type: Date,
        default: Date.now
    },
    items: [
        {
            name: String,
            quantity: Number,
            unit: String
        }
    ]
});

export default mongoose.model("groceries", groceryListSchema);