import {
  getFinancialSummary,
  formatCurrency,
} from '../core/transactionEngine.js';

export const renderSummary = () => {
  const { balance, income, expenses } = getFinancialSummary();

  return `
    <section class="summary-grid" aria-label="Financial summary">

      <article class="summary-card">
        <div class="summary-header">
          <span>Total balance</span>
          <span class="summary-icon blue">＄</span>
        </div>
        <strong class="summary-value" id="total-balance">
          ${formatCurrency(balance)}
        </strong>
        <small class="summary-description">
          Available balance
        </small>
      </article>

      <article class="summary-card">
        <div class="summary-header">
          <span>Total income</span>
          <span class="summary-icon green">↗</span>
        </div>
        <strong class="summary-value" id="total-income">
          ${formatCurrency(income)}
        </strong>
        <small class="summary-description positive">
          Incoming transactions
        </small>
      </article>

      <article class="summary-card">
        <div class="summary-header">
          <span>Total expenses</span>
          <span class="summary-icon red">↘</span>
        </div>
        <strong class="summary-value" id="total-expenses">
          ${formatCurrency(expenses)}
        </strong>
        <small class="summary-description negative">
          Outgoing transactions
        </small>
      </article>

    </section>
  `;
};
