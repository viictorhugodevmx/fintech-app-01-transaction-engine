// Module scope
const CURRENCY = 'MXN';
const INITIAL_BALANCE = 64000;

export const calculateBalance = (income, expenses) => {
  // Function scope
  let balance = INITIAL_BALANCE;

  balance += income;
  balance -= expenses;

  return balance;
};

export const calculateTransferFee = (amount) => {
  let fee = 0;

  if (amount >= 10000) {
    // Block scope
    const feeRate = 0.015;

    fee = amount * feeRate;
  }

  return fee;
};

export const formatCurrency = (amount) => {
  return new Intl.NumberFormat('es-MX', {
    style: 'currency',
    currency: CURRENCY,
  }).format(amount);
};

export const getFinancialSummary = () => {
  const income = 32500;
  const expenses = 12150;

  const balance = calculateBalance(income, expenses);

  return {
    balance,
    income,
    expenses,
  };
};
