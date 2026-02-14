function newPrice(currentPrice, discount) {
    if (typeof currentPrice !== 'number' || typeof discount !== 'number' || discount > 100 || discount < 0) {
        return "Invalid"
    }
    const discountPrice = currentPrice * (discount / 100)
    const finalPrice = currentPrice - discountPrice;
    return finalPrice.toFixed(3);
}
/* const invalid = newPrice(2000, 'anas')
console.log(invalid)
const valid = newPrice(100, 19)
console.log(valid) */






