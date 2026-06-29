/**
 * Customer Controller Layer
 */
const customerService = require('../services/customerService');

async function getAll(req, res) {
  try {
    const search = req.query.search || '';
    const customers = await customerService.getAllCustomers(search);
    res.status(200).json({ success: true, data: customers });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
}

async function getById(req, res) {
  try {
    const customer = await customerService.getCustomerById(req.params.id);
    res.status(200).json({ success: true, data: customer });
  } catch (err) {
    res.status(404).json({ success: false, message: err.message });
  }
}

async function create(req, res) {
  try {
    const newId = await customerService.createCustomer(req.body);
    res.status(201).json({ success: true, message: 'Customer profile registered successfully.', data: { customerId: newId } });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
}

async function update(req, res) {
  try {
    await customerService.updateCustomer(req.params.id, req.body);
    res.status(200).json({ success: true, message: 'Customer profile updated successfully.' });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
}

async function remove(req, res) {
  try {
    await customerService.deleteCustomer(req.params.id);
    res.status(200).json({ success: true, message: 'Customer profile deleted successfully.' });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
}

module.exports = {
  getAll,
  getById,
  create,
  update,
  remove
};
