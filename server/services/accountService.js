/**
 * Account Service Layer
 */
const accountRepository = require('../repositories/accountRepository');
const customerRepository = require('../repositories/customerRepository');

async function getAllAccounts(filters) {
  return accountRepository.findAll(filters);
}

async function getAccountById(id) {
  const account = await accountRepository.findById(id);
  if (!account) {
    throw new Error('Bank account not found.');
  }
  return account;
}

async function openAccount(accountData) {
  // Validate customer exists and is active
  const customer = await customerRepository.findById(accountData.customerId);
  if (!customer) {
    throw new Error('Customer does not exist.');
  }
  if (customer.STATUS !== 'ACTIVE') {
    throw new Error('Cannot open account for an inactive or suspended customer profile.');
  }

  // Savings accounts cannot overdraft
  if (accountData.accountType === 'SAVINGS' && parseFloat(accountData.overdraftLimit) > 0) {
    throw new Error('Savings accounts are not permitted to hold an overdraft limit.');
  }

  return accountRepository.open(accountData);
}

async function closeAccount(id) {
  const account = await getAccountById(id);
  if (parseFloat(account.BALANCE) !== 0.00) {
    throw new Error(`Cannot close account. Balance must be exactly 0.00. Current balance is: $${account.BALANCE}`);
  }
  return accountRepository.close(id);
}

module.exports = {
  getAllAccounts,
  getAccountById,
  openAccount,
  closeAccount
};
