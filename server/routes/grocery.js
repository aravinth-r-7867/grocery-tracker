import express from 'express';
import GroceryList from '../schema/grocery.js';
import { ObjectId } from 'mongodb';

const router = express.Router();

// GET all groceries
router.get('/', async (req, res) => {
    try {
        const groceries = await GroceryList.find();
        res.status(200).json(groceries);
    } catch (error) {
        console.error("Error fetching groceries:", error);
        res.status(500).json({ error: "Failed to fetch groceries" });
    }
});

// POST new grocery
router.post('/', async (req, res) => {
    try {
        const { name, quantity, unit, listId, itemIndex, itemId, action } = req.body;
        
        // Validation: name and quantity are required only if NOT deleting
        if ((!name || !quantity) && action !== "delete" && action !== "deleteItem") {
            return res.status(400).json({ error: "Name and quantity are required" });
        }

        const newGroceryList = new GroceryList({
            date: new Date(),
            items: [
                {
                    name,
                    quantity,
                    unit
                }
            ]
        });

        // if listId is provided, update the list
        if (action === "update") {
            const result = await GroceryList.updateOne({ _id: new ObjectId(listId) }, { $push: { items: { name, quantity, unit } } });
            return res.status(200).json({ message: "Grocery updated successfully" });
        } else if (action === "delete") {
            await GroceryList.updateOne(
                { _id: new ObjectId(listId) },
                {
                    $pull: { items: { _id: new ObjectId(itemIndex) } }
                }
            );
            return res.status(200).json({ message: "Grocery item deleted successfully" });
        } else if (action === "add") {
            const savedList = await newGroceryList.save();
            return res.status(201).json(savedList);
        } else if (action === "updateItem") {
            // Update a specific item within the list
            await GroceryList.updateOne(
                { _id: new ObjectId(listId), "items._id": new ObjectId(itemId) },
                { 
                    $set: { 
                        "items.$.name": name,
                        "items.$.quantity": quantity,
                        "items.$.unit": unit
                    } 
                }
            );
            return res.status(200).json({ message: "Grocery item updated successfully" });
        } else if (action === "deleteItem") {
            // Delete a specific item from the list
            await GroceryList.updateOne(
                { _id: new ObjectId(listId) },
                {
                    $pull: { items: { _id: new ObjectId(itemId) } }
                }
            );
            return res.status(200).json({ message: "Grocery item deleted successfully" });
        }
        
    } catch (error) {
        console.error("Error processing grocery request:", error);
        res.status(500).json({ error: "Failed to process grocery request" });
    }
});

// DELETE grocery by ID
router.delete('/:id', async (req, res) => {
    try {
        const { id } = req.params;
        
        if (!ObjectId.isValid(id)) {
            return res.status(400).json({ error: "Invalid grocery ID" });
        }

        const result = await GroceryList.deleteOne({ _id: new ObjectId(id) });
        
        if (result.deletedCount === 0) {
            return res.status(404).json({ error: "Grocery not found" });
        }

        res.status(200).json({ message: "Grocery deleted successfully" });
    } catch (error) {
        console.error("Error deleting grocery:", error);
        res.status(500).json({ error: "Failed to delete grocery" });
    }
});

export default router;
