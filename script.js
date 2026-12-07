// Constants
const shopName = 'Cocotaku Hub';
const currentYear = new Date().getFullYear();

// Starting prices of each product
const tanjiroPrice = 2500;
const ps5Price = 2800;
const luffyPrice = 3000;

// Running total, starts at 0 and grows
let total = 0;
total = total + tanjiroPrice;
total = total + ps5Price;
total = total + luffyPrice;

// Write the shop name into the header
const nameEl = document.getElementById('shop-name');
if (nameEl) {
  nameEl.textContent = shopName;
}

// Dynamic copyright line in the footer
const copyrightEl = document.getElementById('copyright');
if (copyrightEl) {
  copyrightEl.textContent = '© ' + currentYear + ' ' + shopName;
}

// Computed value shown on the page (index only)
const totalEl = document.getElementById('bundle-total');
if (totalEl) {
  totalEl.textContent = 'Get all three for as low as ₱' + total.toLocaleString();
}

// Labelled console logs
console.log('Shop name:', shopName);
console.log('Current year:', currentYear);
console.log('Bundle total:', total);