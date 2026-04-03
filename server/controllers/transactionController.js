const Transaction = require("../models/Transaction");

// ADD TRANSACTION
exports.addTransaction = async (req, res) => {
  try {
    const { userId, title, amount, type, category, date } = req.body;

    const transaction = new Transaction({
      userId,
      title,
      amount,
      type,
      category,
      date
    });

    await transaction.save();

    res.status(201).json({ message: "Transaction added successfully" });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// GET ALL TRANSACTIONS (for user)
exports.getTransactions = async (req, res) => {
  try {
    const { userId } = req.params;

    const transactions = await Transaction.find({ userId }).sort({ date: -1 });

    res.json(transactions);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};