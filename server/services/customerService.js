/**
 * Customer Service Layer
 */
const customerRepository = require('../repositories/customerRepository');

async function getAllCustomers(search) {
  return customerRepository.findAll(search);
}

async function getCustomerById(id) {
  const customer = await customerRepository.findById(id);
  if (!customer) {
    throw new Error('Customer profile not found.');
  }
  return customer;
}

async function createCustomer(customerData) {
  // Validate age (must be >= 18)
  const dob = new Date(customerData.dateOfBirth);
  const ageDiff = Date.now() - dob.getTime();
  const ageDate = new Date(ageDiff);
  const age = Math.abs(ageDate.getUTCFullYear() - 1970);
  
  if (age < 18) {
    throw new Error('Customer must be at least 18 years old.');
  }

  return customerRepository.create(customerData);
}

async function updateCustomer(id, customerData) {
  await getCustomerById(id); // Ensure exists
  return customerRepository.update(id, customerData);
}

async function deleteCustomer(id) {
  await getCustomerById(id); // Ensure exists
  return customerRepository.remove(id);
}

module.exports = {
  getAllCustomers,
  getCustomerById,
  createCustomer,
  updateCustomer,
  deleteCustomer
};
