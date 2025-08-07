const Inventory = require("../models/inventory");

const getItems = async (req, res) => {
  try {
    const items = await Inventory.find(req.query);
    res.status(200).json(items);
  } catch (err) {
    res
      .status(500)
      .json({ error: "Error fetching items", details: err.message });
  }
};

const addItem = async (req, res) => {
  try {
    const newItem = await Inventory.create(req.body);
    res.status(201).json({ message: "Item added", item: newItem });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

module.exports = { getItems, addItem };
