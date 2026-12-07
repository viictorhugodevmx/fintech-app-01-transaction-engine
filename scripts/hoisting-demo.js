console.log('\n===== 1. VAR HOISTING =====');

console.log(balance);
var balance = 10000;
console.log(balance);

console.log('\n===== 2. LET AND TDZ =====');

try {
  console.log(income);
} catch (error) {
  console.log(error.name);
}

let income = 5000;
console.log(income);

console.log('\n===== 3. CONST AND TDZ =====');

try {
  console.log(currency);
} catch (error) {
  console.log(error.name);
}

const currency = 'MXN';
console.log(currency);

console.log('\n===== 4. FUNCTION DECLARATION =====');

console.log(calculateTotal(100, 200));

function calculateTotal(a, b) {
  return a + b;
}

console.log('\n===== 5. ARROW FUNCTION =====');

try {
  console.log(calculateFee(1000));
} catch (error) {
  console.log(error.name);
}

const calculateFee = amount => amount * 0.02;

console.log(calculateFee(1000));

console.log('\n===== 6. VAR FUNCTION EXPRESSION =====');

try {
  console.log(calculateTax(1000));
} catch (error) {
  console.log(error.name);
}

var calculateTax = function (amount) {
  return amount * 0.16;
};

console.log(calculateTax(1000));
