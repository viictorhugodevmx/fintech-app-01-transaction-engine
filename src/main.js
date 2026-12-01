import './style.css';

import { renderSidebar } from './components/sidebar.js';
import { renderHeader } from './components/header.js';
import { renderSummary } from './components/summary.js';
import { renderTransactions } from './components/transactions.js';

const app = document.querySelector('#app');

app.innerHTML = `
  <div class="app-layout">

    ${renderSidebar()}

    <div class="workspace">

      ${renderHeader()}

      <main class="main-content">

        <section class="page-heading">
          <div>
            <span class="eyebrow">FINTECH INTERVIEW LAB</span>
            <h1>Transaction overview</h1>
            <p>Monitor and manage your financial movements.</p>
          </div>
          <span class="environment-badge">
            ● Sandbox environment
          </span>
        </section>

        ${renderSummary()}

        ${renderTransactions()}

        <footer class="workspace-footer">
          Fintech Interview Lab · APP 01 · JavaScript Fundamentals
        </footer>

      </main>

    </div>

  </div>
`;
