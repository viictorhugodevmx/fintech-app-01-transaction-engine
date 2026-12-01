export const renderSidebar = () => `
  <aside class="sidebar">
    <div class="brand">
      <span class="brand-logo">F</span>
      <div>
        <strong>Fintech Lab</strong>
        <small>Financial workspace</small>
      </div>
    </div>

    <span class="nav-label">WORKSPACE</span>

    <nav class="navigation" aria-label="Main navigation">
      <button type="button" class="nav-item" disabled>
        <span>▦</span> Overview
      </button>

      <button type="button" class="nav-item active" aria-current="page">
        <span>⇄</span> Transactions
      </button>

      <button type="button" class="nav-item" disabled>
        <span>▣</span> Accounts
      </button>

      <button type="button" class="nav-item" disabled>
        <span>◷</span> Activity
      </button>

      <button type="button" class="nav-item" disabled>
        <span>⚙</span> Settings
      </button>
    </nav>

    <div class="sidebar-footer">
      <strong>APP 01</strong>
      <span>Vanilla JavaScript</span>
      <small>Educational workspace</small>
    </div>
  </aside>
`;
