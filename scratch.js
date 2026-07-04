const fs = require('fs');

let content = fs.readFileSync('public/data/product.ts', 'utf8');

// Convert prices to VND (approx 25,000 VND / USD), rounded to nearest 10,000
content = content.replace(/price:\s*(\d+)/g, (match, p1) => {
    let p = parseInt(p1);
    if (p > 100000) return match; // already in VND?
    let newPrice = Math.round((p * 25000) / 100000) * 100000 - 10000; // e.g., 29,990,000
    if (newPrice < 0) newPrice = Math.round((p * 25000) / 10000) * 10000;
    return `price: ${newPrice}`;
});

content = content.replace(/originalPrice:\s*(\d+)/g, (match, p1) => {
    let p = parseInt(p1);
    if (p > 100000) return match;
    let newPrice = Math.round((p * 25000) / 100000) * 100000 - 10000;
    if (newPrice < 0) newPrice = Math.round((p * 25000) / 10000) * 10000;
    return `originalPrice: ${newPrice}`;
});

// Randomize display flags
content = content.replace(/isFeatured:\s*(true|false)/g, () => `isFeatured: ${Math.random() > 0.5}`);
content = content.replace(/isBestSeller:\s*(true|false)/g, () => `isBestSeller: ${Math.random() > 0.5}`);
content = content.replace(/isNewArrival:\s*(true|false)/g, () => `isNewArrival: ${Math.random() > 0.5}`);

fs.writeFileSync('public/data/product.ts', content);
console.log("Updated products");
