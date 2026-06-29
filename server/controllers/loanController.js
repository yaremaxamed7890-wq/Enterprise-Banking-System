/**
 * Loan and Payment Controller Layer
 */
const loanService = require('../services/loanService');

async function getAll(req, res) {
  try {
    const filters = {
      customer_id: req.query.customer_id,
      status: req.query.status
    };
    const loans = await loanService.getAllLoans(filters);
    res.status(200).json({ success: true, data: loans });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
}

async function getById(req, res) {
  try {
    const loan = await loanService.getLoanById(req.params.id);
    res.status(200).json({ success: true, data: loan });
  } catch (err) {
    res.status(404).json({ success: false, message: err.message });
  }
}

async function apply(req, res) {
  try {
    const loanId = await loanService.applyLoan(req.body);
    res.status(210).json({ success: true, message: 'Loan application submitted.', data: { loanId } });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
}

async function approve(req, res) {
  try {
    const { loanId } = req.body;
    const userId = req.user.userId;
    
    await loanService.approveLoan(loanId, userId);
    res.status(200).json({ success: true, message: 'Loan request approved and disbursed.' });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
}

async function pay(req, res) {
  try {
    const payId = await loanService.processPayment(req.body);
    res.status(200).json({ success: true, message: 'Installment payment posted successfully.', data: { paymentId: payId } });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
}

async function getPayments(req, res) {
  try {
    const payments = await loanService.getLoanPayments({ loan_id: req.query.loan_id });
    res.status(200).json({ success: true, data: payments });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
}

module.exports = {
  getAll,
  getById,
  apply,
  approve,
  pay,
  getPayments
};
