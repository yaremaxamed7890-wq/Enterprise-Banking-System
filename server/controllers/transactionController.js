/**
 * Transaction Controller Layer
 */
const transactionService = require('../services/transactionService');

async function getAll(req, res) {
  try {
    const filters = {
      account_id: req.query.account_id,
      customer_id: req.query.customer_id
    };
    const txs = await transactionService.getAllTransactions(filters);
    res.status(200).json({ success: true, data: txs });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
}

async function getById(req, res) {
  try {
    const tx = await transactionService.getTransactionById(req.params.id);
    res.status(200).json({ success: true, data: tx });
  } catch (err) {
    res.status(404).json({ success: false, message: err.message });
  }
}

async function deposit(req, res) {
  try {
    await transactionService.deposit(req.body);
    res.status(200).json({ success: true, message: 'Cash deposit posted successfully.' });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
}

async function withdraw(req, res) {
  try {
    await transactionService.withdraw(req.body);
    res.status(200).json({ success: true, message: 'Cash withdrawal posted successfully.' });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
}

async function transfer(req, res) {
  try {
    await transactionService.transfer(req.body);
    res.status(200).json({ success: true, message: 'Fund transfer executed successfully.' });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
}

module.exports = {
  getAll,
  getById,
  deposit,
  withdraw,
  transfer
};
