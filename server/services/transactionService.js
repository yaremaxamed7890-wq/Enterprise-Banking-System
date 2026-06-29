/**
 * Transaction Service Layer
 */
const transactionRepository = require('../repositories/transactionRepository');
const accountRepository = require('../repositories/accountRepository');

async function getAllTransactions(filters) {
  return transactionRepository.findAll(filters);
}

async function getTransactionById(id) {
  const tx = await transactionRepository.findById(id);
  if (!tx) {
    throw new Error('Transaction record not found.');
  }
  return tx;
}

async function deposit(data) {
  const account = await accountRepository.findById(data.accountId);
  if (!account) {
    throw new Error('Target account not found.');
  }
  if (account.STATUS !== 'ACTIVE') {
    throw new Error('Target account is CLOSED or INACTIVE.');
  }

  const payload = {
    accountId: data.accountId,
    amount: parseFloat(data.amount),
    description: data.description || 'Cash Deposit',
    reference: `DEP-${Date.now()}`
  };

  return transactionRepository.deposit(payload);
}

async function withdraw(data) {
  const account = await accountRepository.findById(data.accountId);
  if (!account) {
    throw new Error('Source account not found.');
  }
  if (account.STATUS !== 'ACTIVE') {
    throw new Error('Source account is CLOSED or INACTIVE.');
  }

  const amount = parseFloat(data.amount);
  const maxLimit = parseFloat(account.BALANCE) + parseFloat(account.OVERDRAFT_LIMIT);
  
  if (amount > maxLimit) {
    throw new Error(`Insufficient funds. Request: $${amount.toFixed(2)}, Maximum available: $${maxLimit.toFixed(2)}`);
  }

  const payload = {
    accountId: data.accountId,
    amount: amount,
    description: data.description || 'Cash Withdrawal',
    reference: `WTH-${Date.now()}`
  };

  return transactionRepository.withdraw(payload);
}

async function transfer(data) {
  const sourceAccount = await accountRepository.findById(data.sourceAccountId);
  if (!sourceAccount) {
    throw new Error('Source account not found.');
  }
  if (sourceAccount.STATUS !== 'ACTIVE') {
    throw new Error('Source account is CLOSED or INACTIVE.');
  }

  const destAccount = await accountRepository.findByNumber(data.destinationAccountNumber);
  if (!destAccount) {
    throw new Error(`Destination account number '${data.destinationAccountNumber}' does not exist.`);
  }
  if (destAccount.STATUS !== 'ACTIVE') {
    throw new Error('Destination account is CLOSED or INACTIVE.');
  }

  if (sourceAccount.ACCOUNT_NUMBER === destAccount.ACCOUNT_NUMBER) {
    throw new Error('Source and destination accounts cannot be the same.');
  }

  const amount = parseFloat(data.amount);
  const maxLimit = parseFloat(sourceAccount.BALANCE) + parseFloat(sourceAccount.OVERDRAFT_LIMIT);
  
  if (amount > maxLimit) {
    throw new Error(`Insufficient funds for transfer. Request: $${amount.toFixed(2)}, Available: $${maxLimit.toFixed(2)}`);
  }

  const payload = {
    sourceAccountId: data.sourceAccountId,
    destinationAccountNumber: data.destinationAccountNumber,
    amount: amount,
    description: data.description || 'Fund Transfer Outbound',
    reference: `TRF-${Date.now()}`
  };

  return transactionRepository.transfer(payload);
}

module.exports = {
  getAllTransactions,
  getTransactionById,
  deposit,
  withdraw,
  transfer
};
