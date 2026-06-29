/**
 * Loan Service Layer
 */
const loanRepository = require('../repositories/loanRepository');
const customerRepository = require('../repositories/customerRepository');
const accountRepository = require('../repositories/accountRepository');

async function getAllLoans(filters) {
  return loanRepository.findAll(filters);
}

async function getLoanById(id) {
  const loan = await loanRepository.findById(id);
  if (!loan) {
    throw new Error('Loan record not found.');
  }
  return loan;
}

async function applyLoan(loanData) {
  // Check customer status
  const customer = await customerRepository.findById(loanData.customerId);
  if (!customer) {
    throw new Error('Borrower customer profile does not exist.');
  }
  if (customer.STATUS !== 'ACTIVE') {
    throw new Error('Cannot apply for loan on behalf of a suspended or inactive customer.');
  }

  // Pre-calculate default interest rate based on loan type
  let rate = 7.50;
  if (loanData.loanType === 'HOME') {
    rate = 4.25;
  } else if (loanData.loanType === 'AUTO') {
    rate = 5.99;
  }
  
  loanData.interestRate = rate;

  return loanRepository.apply(loanData);
}

async function approveLoan(loanId, userId) {
  const loan = await getLoanById(loanId);
  if (loan.STATUS !== 'PENDING') {
    throw new Error(`Cannot approve loan. Status is already ${loan.STATUS}`);
  }

  return loanRepository.approve(loanId, userId);
}

async function processPayment(paymentData) {
  const loan = await getLoanById(paymentData.loanId);
  if (loan.STATUS !== 'APPROVED') {
    throw new Error('Cannot pay installment. Loan is not in active APPROVED state.');
  }

  const remaining = parseFloat(loan.REMAINING_BALANCE);
  const amount = parseFloat(paymentData.amount);

  if (amount <= 0.00) {
    throw new Error('Payment installment amount must be greater than zero.');
  }

  if (amount > remaining) {
    throw new Error(`Payment exceeds remaining outstanding balance of $${remaining.toFixed(2)}.`);
  }

  // Check customer source account balance
  const account = await accountRepository.findById(paymentData.accountId);
  if (!account) {
    throw new Error('Debit source bank account not found.');
  }
  if (account.STATUS !== 'ACTIVE') {
    throw new Error('Debit source account is closed or inactive.');
  }

  const availableFunds = parseFloat(account.BALANCE) + parseFloat(account.OVERDRAFT_LIMIT);
  if (amount > availableFunds) {
    throw new Error(`Insufficient funds. Payment: $${amount.toFixed(2)}, Available: $${availableFunds.toFixed(2)}`);
  }

  paymentData.reference = `PAY-${Date.now()}`;
  return loanRepository.pay(paymentData);
}

async function getLoanPayments(filters) {
  return loanRepository.findPayments(filters);
}

module.exports = {
  getAllLoans,
  getLoanById,
  applyLoan,
  approveLoan,
  processPayment,
  getLoanPayments
};
