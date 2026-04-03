const express = require("express");
const router = express.Router();
const { addTransaction, getTransactions } = require("../controllers/transactionController");

// Add
router.post("/add", addTransaction);

// Get all
router.get("/:userId", getTransactions);

module.exports = router;