/**
 * Account Controller Layer
 */
const accountService = require('../services/accountService');

async function getAll(req, res) {
  try {
    const filters = {
      customer_id: req.query.customer_id,
      account_type: req.query.account_type,
      status: req.query.status
    };
    const accounts = await accountService.getAllAccounts(filters);
    res.status(200).json({ success: true, data: accounts });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
}

async function getById(req, res) {
  try {
    const account = await accountService.getAccountById(req.params.id);
    res.status(200).json({ success: true, data: account });
  } catch (err) {
    res.status(404).json({ success: false, message: err.message });
  }
}

async function open(req, res) {
  try {
    const newId = await accountService.openAccount(req.body);
    res.status(201).json({ success: true, message: 'Bank account opened successfully.', data: { accountId: newId } });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
}

async function close(req, res) {
  try {
    const { accountId } = req.body;
    await accountService.closeAccount(accountId);
    res.status(200).json({ success: true, message: 'Account closed successfully.' });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
}

module.exports = {
  getAll,
  getById,
  open,
  close
};
