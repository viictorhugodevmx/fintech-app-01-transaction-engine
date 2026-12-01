export const renderTransactions = () => `
  <section class="transactions-panel">

    <div class="panel-heading">
      <div>
        <h2>Recent transactions</h2>
        <p>Manage and review your financial movements.</p>
      </div>
      <span class="demo-badge">Demo data</span>
    </div>

    <div class="toolbar">
      <div class="filters">
        <input
          id="search-transactions"
          class="search-input"
          type="search"
          placeholder="Search transactions..."
          aria-label="Search transactions"
          disabled
        />

        <select id="type-filter" aria-label="Transaction type" disabled>
          <option value="all">All types</option>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>
      </div>

      <button id="add-transaction" class="primary-button" disabled>
        + Transaction
      </button>
    </div>

    <div class="table-container">
      <table>
        <thead>
          <tr>
            <th scope="col">Transaction</th>
            <th scope="col">Date</th>
            <th scope="col">Type</th>
            <th scope="col">Amount</th>
            <th scope="col">Status</th>
          </tr>
        </thead>

        <tbody id="transactions-body">
          <tr>
            <td>
              <strong>Payroll deposit</strong>
              <small>TXN-001</small>
            </td>
            <td>Dec 01, 2026</td>
            <td>Income</td>
            <td class="positive">+$25,000.00</td>
            <td><span class="status completed">Completed</span></td>
          </tr>

          <tr>
            <td>
              <strong>Card payment</strong>
              <small>TXN-002</small>
            </td>
            <td>Nov 30, 2026</td>
            <td>Expense</td>
            <td class="negative">-$1,250.00</td>
            <td><span class="status completed">Completed</span></td>
          </tr>

          <tr>
            <td>
              <strong>Bank transfer</strong>
              <small>TXN-003</small>
            </td>
            <td>Nov 29, 2026</td>
            <td>Income</td>
            <td class="positive">+$7,500.00</td>
            <td><span class="status completed">Completed</span></td>
          </tr>

          <tr>
            <td>
              <strong>Monthly rent</strong>
              <small>TXN-004</small>
            </td>
            <td>Nov 28, 2026</td>
            <td>Expense</td>
            <td class="negative">-$9,500.00</td>
            <td><span class="status completed">Completed</span></td>
          </tr>

          <tr>
            <td>
              <strong>Online purchase</strong>
              <small>TXN-005</small>
            </td>
            <td>Nov 27, 2026</td>
            <td>Expense</td>
            <td class="negative">-$1,400.00</td>
            <td><span class="status completed">Completed</span></td>
          </tr>
        </tbody>
      </table>
    </div>

    <footer class="panel-footer">
      <span id="transaction-count">Showing 5 transactions</span>
      <span>Currency: MXN</span>
    </footer>

  </section>
`;
