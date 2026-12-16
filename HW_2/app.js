let userAge = 10;
let price;
let number = 8;
let amount = -34;
let orderprice = 25000;

if (userAge >= 18) {
    price = 1000;
} else {
    price = 500
}
console.log('Price the ticket: ' + price)

if (number % 2 === 0) {
    console.log('Чётное: ' + number);
}
if (number % 2 !== 0) {
    console.log('Не чётное: ' + number);
}
if (amount > 0) {
    console.log(amount + ' это доход');
} if (amount < 0) {
    console.log(amount + ' это расход');
} else {
    console.log('на нуле');
}
if (orderprice >= 3000) {
    console.log('Доставка бесплатная');
} if (orderprice < 3000) {
    console.log('Доставка  патная');
}