/* CSV importer:
   - Reads ./data/products.csv (columns: id,title,description,price,image,supplier_sku)
   - Normalizes and writes ./data/products.json
*/
const fs = require('fs');
const path = require('path');
const parse = require('csv-parse/lib/sync');

const inPath = path.join(__dirname, '../data/products.csv');
const outPath = path.join(__dirname, '../data/products.json');

if (!fs.existsSync(inPath)) {
  console.error('No products.csv found in data/. Create data/products.csv first.');
  process.exit(1);
}

const raw = fs.readFileSync(inPath, 'utf8');
const rows = parse(raw, { columns: true, skip_empty_lines: true });

const products = rows.map(r => ({
  id: r.id || r.supplier_sku || `prod-${Math.random().toString(36).slice(2,9)}`,
  title: r.title || 'Untitled',
  description: r.description || '',
  price: parseFloat(r.price || '0'),
  image: r.image || 'https://via.placeholder.com/400x300?text=Product',
  supplier_sku: r.supplier_sku || ''
}));

fs.writeFileSync(outPath, JSON.stringify(products, null, 2));
console.log(`Imported ${products.length} products -> data/products.json`);