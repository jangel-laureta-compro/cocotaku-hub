// ===== Basics =====
const shopName = 'Cocotaku Hub';
const currentYear = new Date().getFullYear();

const tanjiroPrice = 2500;
const ps5Price = 2800;
const luffyPrice = 3000;

let total = 0;
total = total + tanjiroPrice;
total = total + ps5Price;
total = total + luffyPrice;

const nameEl = document.getElementById('shop-name');
if (nameEl) {
  nameEl.textContent = shopName;
}

const copyrightEl = document.getElementById('copyright');
if (copyrightEl) {
  copyrightEl.textContent = '© ' + currentYear + ' ' + shopName;
}

const totalEl = document.getElementById('bundle-total');
if (totalEl) {
  totalEl.textContent = 'Get all three for as low as ₱' + total.toLocaleString();
}

// ===== Decision 1: stock status (all three products) =====
const tanjiroStock = 7;
const ps5Stock = 15;
const luffyStock = 0;

// Tanjiro
let tanjiroMessage;
if (tanjiroStock > 10) {
  tanjiroMessage = 'In stock';
} else if (tanjiroStock >= 1) {
  tanjiroMessage = 'Only a few left';
} else {
  tanjiroMessage = 'Sold out';
}

// PS5 game
let ps5Message;
if (ps5Stock > 10) {
  ps5Message = 'In stock';
} else if (ps5Stock >= 1) {
  ps5Message = 'Only a few left';
} else {
  ps5Message = 'Sold out';
}

// Luffy
let luffyMessage;
if (luffyStock > 10) {
  luffyMessage = 'In stock';
} else if (luffyStock >= 1) {
  luffyMessage = 'Only a few left';
} else {
  luffyMessage = 'Sold out';
}

const tanjiroStockEl = document.getElementById('stock-tanjiro');
if (tanjiroStockEl) {
  tanjiroStockEl.textContent = 'Availability: ' + tanjiroMessage;
}

const ps5StockEl = document.getElementById('stock-ps5');
if (ps5StockEl) {
  ps5StockEl.textContent = 'Availability: ' + ps5Message;
}

const luffyStockEl = document.getElementById('stock-luffy');
if (luffyStockEl) {
  luffyStockEl.textContent = 'Availability: ' + luffyMessage;
}

// ===== Decision 2: free delivery check =====
const orderTotal = 5300;
const isMember = true;
const freeDeliveryMinimum = 5000;

// Both conditions must be true
const qualifiesForFree = isMember === true && orderTotal >= freeDeliveryMinimum;
const deliveryFee = qualifiesForFree ? 0 : 150;
const finalTotal = orderTotal + deliveryFee;

const deliveryEl = document.getElementById('delivery-result');
if (deliveryEl) {
  deliveryEl.textContent =
    'Order: ₱' + orderTotal.toLocaleString() +
    ' | Delivery: ₱' + deliveryFee +
    ' | Total: ₱' + finalTotal.toLocaleString();
}

// ===== Decision 3: shop open or closed =====
const isShopOpen = true;
const openMessage = isShopOpen ? 'Open today' : 'Closed today';

const statusEl = document.getElementById('shop-status');
if (statusEl) {
  statusEl.textContent = openMessage;
}

// ===== Console logs =====
console.log('Shop name:', shopName);
console.log('Current year:', currentYear);
console.log('Bundle total:', total);
console.log('Tanjiro stock:', tanjiroMessage);
console.log('PS5 stock:', ps5Message);
console.log('Luffy stock:', luffyMessage);
console.log('Delivery fee:', deliveryFee);
console.log('Shop status:', openMessage);