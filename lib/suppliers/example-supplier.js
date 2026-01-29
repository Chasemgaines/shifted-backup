// Example supplier adapter demonstrating createOrder API call pattern.
// Replace with real supplier API calls and error handling.

const axios = require('axios');

class ExampleSupplier {
  constructor({ apiKey }) {
    this.apiKey = apiKey;
    this.baseUrl = process.env.ORDER_FORWARDING_URL || 'https://example-supplier-api.com';
  }

  async createOrder({ external_id, items, customer, shipping }) {
    // In production:
    // - map items to supplier SKUs
    // - include auth headers, handle responses and errors
    const payload = {
      external_id,
      items: items.map(i => ({ sku: i.supplier_sku, qty: i.qty || 1, price: i.price })),
      customer,
      shipping
    };

    // Demo: if no API key, simulate success
    if (!this.apiKey) {
      return { simulated: true, payload };
    }

    // Real request
    const resp = await axios.post(`${this.baseUrl}/orders`, payload, {
      headers: { Authorization: `Bearer ${this.apiKey}` }
    });
    return resp.data;
  }
}

module.exports = ExampleSupplier;