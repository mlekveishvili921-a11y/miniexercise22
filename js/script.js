const quantityText = '3';
const priceText = '12.5';
const discountText = '5 ლარი';

const  quantity= Number(quantityText);
const price = Number('12.5');
const discount = parseInt(discountText);

console.log("რაოდენობა:", quantity,typeof quantity);
console.log("ფასი:",price,typeof price);
console.log("ფასდაკლება:", discount,typeof discount);

const total = quantity * price;
console.log('ჯამი:',total);
console.log('ფასდაკლებით:', total-discount);
