let prices = [200,300,150,400]
let total = 0;
let discount = 0;
let finalAccount = 0;
for (let i=0; i<prices.length;i++) {
    total += prices[i];
}
if(total > 1000) {
    discount += prices[i];
}
finalAmount = total - discount;
console.log("Total: "+ total)
console.log("Discount: "+ discount)
console.log("FinalAmount: "+ finalAmount)

