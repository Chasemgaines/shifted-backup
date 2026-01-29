// Simple supplier adapter registry.
// Add new adapters here (example below).
const ExampleSupplier = require('./example-supplier');

const adapters = {
  'example-supplier': new ExampleSupplier({
    apiKey: process.env.SUPPLIER_API_KEY || ''
  })
};

module.exports = {
  getAdapter: (id) => adapters[id]
};