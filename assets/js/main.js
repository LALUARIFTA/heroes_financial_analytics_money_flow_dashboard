    /* =========================================================================
       1. CONSTANTS, DEFAULT DATASET & PERSISTENT STATE
       ========================================================================= */
    const STORAGE_KEY = 'heroes_fintech_state_v1';

    const DEFAULT_DATA = {
      theme: 'light',
      cards: [
        { id: 'card-4329', label: 'Credit card', last4: '4329', theme: 'gold', frozen: false, limit: 15000 },
        { id: 'card-8814', label: 'Debit card', last4: '8814', theme: 'obsidian', frozen: false, limit: 25000 }
      ],
      notifications: [
        { id: 'n1', title: 'Monthly Balance Peak Reached', body: 'August net balance hit $78K — highest in Q3.', time: '12m ago', read: false },
        { id: 'n2', title: 'Large Expense Detected', body: '$1,440.25 spent on Shopping via Card **** 4329.', time: '2h ago', read: false },
        { id: 'n3', title: 'Q3 Financial Report Ready', body: 'Your automated Heroes cashflow summary is published.', time: '1d ago', read: false }
      ],
      reports: [
        { id: 'rep-1', name: 'September Cashflow Summary', period: 'September 2026', type: 'Cashflow', generated: '2026-09-30', status: 'Published' },
        { id: 'rep-2', name: 'Q3 Expense Breakdown Audit', period: 'Q3 2026', type: 'Expenses', generated: '2026-09-25', status: 'Published' },
        { id: 'rep-3', name: 'August Executive Revenue Brief', period: 'August 2026', type: 'Executive', generated: '2026-08-31', status: 'Published' },
        { id: 'rep-4', name: 'Mid-Year Tax Preparation', period: 'Full Year 2026', type: 'Tax Audit', generated: '2026-07-15', status: 'Draft' }
      ],
      transactions: [
        // September
        { id: 'tx-1', title: 'Whole Foods & Bistro', amount: 1860.19, type: 'expense', source: 'Own money', cardId: 'card-8814', category: 'Food & Drinks', channel: 'In-store shopping', date: '2026-09-26', month: 'Sep', status: 'Completed', notes: 'Monthly organic groceries & team lunches' },
        { id: 'tx-2', title: 'Blue Bottle & Dining', amount: 1860.00, type: 'expense', source: 'Own money', cardId: 'card-4329', category: 'Food & Drinks', channel: 'Online purchase', date: '2026-09-22', month: 'Sep', status: 'Completed', notes: 'Client catering & coffee subscriptions' },
        { id: 'tx-3', title: 'IMAX & Live Concerts', amount: 1620.75, type: 'expense', source: 'Own money', cardId: 'card-8814', category: 'Entertainment', channel: 'Online purchase', date: '2026-09-19', month: 'Sep', status: 'Completed', notes: 'Event tickets and streaming pass' },
        { id: 'tx-4', title: 'Spotify & Media Suite', amount: 1260.00, type: 'expense', source: 'Credit money', cardId: 'card-4329', category: 'Entertainment', channel: 'Subscriptions', date: '2026-09-17', month: 'Sep', status: 'Completed', notes: 'Annual media & gaming bundle' },
        { id: 'tx-5', title: 'Pacific Grid Utilities', amount: 1920.36, type: 'expense', source: 'Own money', cardId: 'card-8814', category: 'Utilities', channel: 'Transfers', date: '2026-09-14', month: 'Sep', status: 'Completed', notes: 'Electricity, fiber internet, water' },
        { id: 'tx-6', title: 'Apple Store Online', amount: 1440.25, type: 'expense', source: 'Credit money', cardId: 'card-4329', category: 'Shopping', channel: 'Online purchase', date: '2026-09-12', month: 'Sep', status: 'Completed', notes: 'Studio accessories & hardware upgrade' },
        { id: 'tx-7', title: 'Figma & Cloud SaaS', amount: 1180.40, type: 'expense', source: 'Own money', cardId: 'card-4329', category: 'Subscription', channel: 'Subscriptions', date: '2026-09-09', month: 'Sep', status: 'Completed', notes: 'Design & infrastructure subscriptions' },
        { id: 'tx-8', title: 'Uber Black & Express', amount: 859.02, type: 'expense', source: 'Own money', cardId: 'card-8814', category: 'Taxi & Delivery', channel: 'Online purchase', date: '2026-09-05', month: 'Sep', status: 'Pending', notes: 'Airport rides & courier deliveries' },
        { id: 'tx-9', title: 'Stripe Payout — Heroes SaaS', amount: 11896.25, type: 'income', source: 'Own money', cardId: 'card-8814', category: 'Income', channel: 'Transfers', date: '2026-09-02', month: 'Sep', status: 'Completed', notes: 'Monthly recurring revenue settlement' },
        { id: 'tx-10', title: 'Consulting Retainer', amount: 2973.95, type: 'income', source: 'Own money', cardId: 'card-8814', category: 'Income', channel: 'Transfers', date: '2026-09-15', month: 'Sep', status: 'Completed', notes: 'Advisory milestone payment' },
        // August
        { id: 'tx-11', title: 'Enterprise License Payout', amount: 12440.25, type: 'income', source: 'Own money', cardId: 'card-8814', category: 'Income', channel: 'Transfers', date: '2026-08-24', month: 'Aug', status: 'Completed', notes: 'Annual enterprise client renewal' },
        { id: 'tx-12', title: 'Nordstrom & Apparel', amount: 2450.00, type: 'expense', source: 'Credit money', cardId: 'card-4329', category: 'Shopping', channel: 'In-store shopping', date: '2026-08-18', month: 'Aug', status: 'Completed', notes: 'Conference wardrobe' },
        { id: 'tx-13', title: 'AWS & Vercel Hosting', amount: 1890.50, type: 'expense', source: 'Own money', cardId: 'card-4329', category: 'Subscription', channel: 'Subscriptions', date: '2026-08-11', month: 'Aug', status: 'Completed', notes: 'Production cloud infrastructure' },
        { id: 'tx-14', title: 'Fine Dining & Catering', amount: 2122.75, type: 'expense', source: 'Own money', cardId: 'card-8814', category: 'Food & Drinks', channel: 'In-store shopping', date: '2026-08-06', month: 'Aug', status: 'Completed', notes: 'Quarterly team offsite dinner' },
        { id: 'tx-15', title: 'City Energy & Fiber', amount: 2100.00, type: 'expense', source: 'Own money', cardId: 'card-8814', category: 'Utilities', channel: 'Transfers', date: '2026-08-03', month: 'Aug', status: 'Completed', notes: 'Office utilities' },
        // July
        { id: 'tx-16', title: 'Product Revenue Settlement', amount: 9850.00, type: 'income', source: 'Own money', cardId: 'card-8814', category: 'Income', channel: 'Transfers', date: '2026-07-22', month: 'Jul', status: 'Completed', notes: 'July SaaS billing' },
        { id: 'tx-17', title: 'Delta Air & Rideshare', amount: 1640.00, type: 'expense', source: 'Credit money', cardId: 'card-4329', category: 'Taxi & Delivery', channel: 'Online purchase', date: '2026-07-14', month: 'Jul', status: 'Completed', notes: 'Client summit travel' },
        { id: 'tx-18', title: 'Summer Festival & Media', amount: 1420.00, type: 'expense', source: 'Own money', cardId: 'card-8814', category: 'Entertainment', channel: 'Online purchase', date: '2026-07-08', month: 'Jul', status: 'Completed', notes: 'Team recreation' },
        // June, May, April
        { id: 'tx-19', title: 'Q2 Partner Dividend', amount: 8420.00, type: 'income', source: 'Own money', cardId: 'card-8814', category: 'Income', channel: 'Transfers', date: '2026-06-20', month: 'Jun', status: 'Completed', notes: 'Partner payout' },
        { id: 'tx-20', title: 'Workspace Equipment', amount: 2310.00, type: 'expense', source: 'Credit money', cardId: 'card-4329', category: 'Shopping', channel: 'Online purchase', date: '2026-06-11', month: 'Jun', status: 'Flagged', notes: 'Ergonomic desk & monitor' },
        { id: 'tx-21', title: 'May SaaS Subscriptions', amount: 11200.00, type: 'income', source: 'Own money', cardId: 'card-8814', category: 'Income', channel: 'Transfers', date: '2026-05-18', month: 'May', status: 'Completed', notes: 'Monthly revenue' },
        { id: 'tx-22', title: 'Organic Market & Cafe', amount: 1940.00, type: 'expense', source: 'Own money', cardId: 'card-8814', category: 'Food & Drinks', channel: 'In-store shopping', date: '2026-05-09', month: 'May', status: 'Completed', notes: 'Pantry restock' },
        { id: 'tx-23', title: 'April Advisory Payout', amount: 7600.00, type: 'income', source: 'Own money', cardId: 'card-8814', category: 'Income', channel: 'Transfers', date: '2026-04-21', month: 'Apr', status: 'Completed', notes: 'Q2 kickoff retainer' },
        { id: 'tx-24', title: 'Utility & Security Suite', amount: 1580.00, type: 'expense', source: 'Own money', cardId: 'card-4329', category: 'Utilities', channel: 'Transfers', date: '2026-04-07', month: 'Apr', status: 'Completed', notes: 'Quarterly billing' }
      ]
    };

    let appState = loadState();
    let currentView = 'analytics';
    let chartInstances = {};

    // Analytics Filter State
    const analyticsFilter = {
      period: 'month', // 'month' (Sep), 'year', 'Q2', 'Q3', 'all'
      selectedCards: ['card-4329', 'card-8814'],
      selectedCategory: 'All categories',
      showMoreCategories: false,
      reportTab: 'overview', // 'overview', 'income', 'expenses'
      diagramMode: 'sankey', // 'sankey', 'breakdown', 'bars'
      selectedBalanceMonth: 'Aug'
    };

    // Transactions Table State
    const txState = {
      page: 1,
      perPage: 10,
      sortKey: 'date',
      sortDir: 'desc',
      selectedIds: new Set()
    };

    // Reports Table Selection
    const reportSelectedIds = new Set();

    /* =========================================================================
       2. SAFE STORAGE, ESCAPING & UTILITIES
       ========================================================================= */
    function loadState() {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) return structuredClone(DEFAULT_DATA);
        const parsed = JSON.parse(raw);
        if (!parsed || !Array.isArray(parsed.transactions) || !Array.isArray(parsed.cards)) {
          return structuredClone(DEFAULT_DATA);
        }
        return parsed;
      } catch (err) {
        return structuredClone(DEFAULT_DATA);
      }
    }

    function saveState() {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(appState));
      } catch (err) {
        showToast('Storage quota reached; changes kept in session.', 'warning');
      }
    }

    function resetDefaultData() {
      appState = structuredClone(DEFAULT_DATA);
      analyticsFilter.selectedCards = appState.cards.map(c => c.id);
      analyticsFilter.selectedCategory = 'All categories';
      analyticsFilter.period = 'month';
      txState.selectedIds.clear();
      reportSelectedIds.clear();
      saveState();
      applyTheme(appState.theme);
      renderAll();
      showToast('Heroes default dataset restored.', 'success');
    }

    function escapeHtml(str) {
      return String(str ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#039;');
    }

    function formatCurrency(val, showSign = false) {
      const abs = Math.abs(Number(val) || 0);
      const formatted = abs.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
      if (showSign) return (val >= 0 ? '+ $' : '- $') + formatted;
      return '$' + formatted;
    }

    function safeIcons() {
      if (window.lucide && typeof window.lucide.createIcons === 'function') {
        window.lucide.createIcons();
      }
    }

    function destroyChart(key) {
      if (chartInstances[key]) {
        try { chartInstances[key].destroy(); } catch (e) {}
        delete chartInstances[key];
      }
    }

    function animateCountUp(el, targetVal, prefix = '', suffix = '', decimals = 2) {
      if (!el) return;
      const start = 0;
      const duration = 520;
      const startTime = performance.now();
      function tick(now) {
        const progress = Math.min((now - startTime) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = start + (targetVal - start) * eased;
        const absStr = Math.abs(current).toLocaleString('en-US', {
          minimumFractionDigits: decimals,
          maximumFractionDigits: decimals
        });
        const sign = prefix === 'SIGN' ? (current >= 0 ? '+ $' : '- $') : prefix;
        el.textContent = `${sign}${absStr}${suffix}`;
        if (progress < 1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
    }

    function showToast(message, type = 'info') {
      const container = document.getElementById('toastContainer');
      if (!container) return;
      const colors = {
        success: 'bg-emerald-600 text-white',
        error: 'bg-rose-600 text-white',
        warning: 'bg-amber-500 text-white',
        info: 'bg-gray-900 dark:bg-brand-600 text-white'
      };
      const iconName = type === 'success' ? 'check-circle-2' : type === 'error' ? 'alert-circle' : 'sparkles';
      const toast = document.createElement('div');
      toast.className = `toast-enter pointer-events-auto flex items-center gap-3 px-4 py-3 rounded-2xl shadow-float text-sm font-medium ${colors[type] || colors.info}`;
      toast.innerHTML = `<i data-lucide="${iconName}" class="w-4 h-4 shrink-0"></i><span class="flex-1">${escapeHtml(message)}</span>`;
      container.appendChild(toast);
      safeIcons();
      setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateY(8px)';
        toast.style.transition = 'all 0.25s ease';
        setTimeout(() => toast.remove(), 260);
      }, 3200);
    }

    /* =========================================================================
       3. THEME, NAVIGATION, DROPDOWNS & MODALS
       ========================================================================= */
    function applyTheme(mode) {
      appState.theme = mode;
      const html = document.documentElement;
      if (mode === 'dark') {
        html.classList.add('dark');
      } else {
        html.classList.remove('dark');
      }
      saveState();
      // Re-render charts so gridline/text colors adapt cleanly
      if (currentView === 'analytics') renderAnalyticsCharts();
      if (currentView === 'dashboard') renderDashboardView();
      if (currentView === 'history') renderHistoryView();
    }

    function setTheme(mode) {
      applyTheme(mode);
      showToast(`Switched to ${mode === 'dark' ? 'Obsidian Dark' : 'Clean Light'} mode.`, 'info');
    }

    function navigateTo(view) {
      currentView = view;
      document.querySelectorAll('.spa-view').forEach(sec => sec.classList.add('hidden'));
      const target = document.getElementById(`view-${view}`);
      if (target) target.classList.remove('hidden');

      // Update Desktop Nav Indicators
      document.querySelectorAll('.nav-tab').forEach(btn => {
        const isActive = btn.dataset.nav === view;
        btn.classList.toggle('text-gray-900', isActive);
        btn.classList.toggle('dark:text-white', isActive);
        btn.classList.toggle('font-semibold', isActive);
        btn.classList.toggle('text-gray-500', !isActive);
        btn.classList.toggle('dark:text-gray-400', !isActive);
        const ind = btn.querySelector('.nav-indicator');
        if (ind) {
          ind.classList.toggle('scale-x-100', isActive);
          ind.classList.toggle('scale-x-0', !isActive);
        }
      });

      // Update Mobile Nav
      document.querySelectorAll('.mobile-nav-item').forEach(btn => {
        const isActive = btn.dataset.mobileNav === view;
        btn.classList.toggle('bg-brand-50', isActive);
        btn.classList.toggle('dark:bg-brand-900/30', isActive);
        btn.classList.toggle('text-brand-700', isActive);
        btn.classList.toggle('dark:text-brand-300', isActive);
      });

      if (view === 'analytics') renderAnalyticsView();
      if (view === 'dashboard') renderDashboardView();
      if (view === 'transactions') renderTransactionsView();
      if (view === 'history') renderHistoryView();
      safeIcons();
    }

    function toggleDropdown(id) {
      const el = document.getElementById(id);
      if (!el) return;
      const wasHidden = el.classList.contains('hidden');
      closeAllDropdowns();
      if (wasHidden) el.classList.remove('hidden');
    }

    function closeAllDropdowns() {
      ['notifDropdown', 'profileDropdown', 'diagramModeDropdown', 'moneyFlowMenu', 'globalSearchDropdown'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.classList.add('hidden');
      });
    }

    function openModal(id) {
      const el = document.getElementById(id);
      if (el) el.classList.remove('hidden');
      safeIcons();
    }

    function closeModal(id) {
      const el = document.getElementById(id);
      if (el) el.classList.add('hidden');
    }

    function openMobileDrawer() {
      document.getElementById('mobileDrawerBackdrop').classList.remove('hidden');
      document.getElementById('mobileDrawer').classList.remove('-translate-x-full');
    }

    function closeMobileDrawer() {
      document.getElementById('mobileDrawerBackdrop').classList.add('hidden');
      document.getElementById('mobileDrawer').classList.add('-translate-x-full');
    }

    function openDetailDrawer(txId) {
      const tx = appState.transactions.find(t => t.id === txId);
      if (!tx) return;
      const card = appState.cards.find(c => c.id === tx.cardId);
      const body = document.getElementById('detailDrawerBody');
      body.innerHTML = `
        <div class="flex items-center gap-4">
          <div class="w-14 h-14 rounded-2xl bg-brand-50 dark:bg-brand-900/40 text-brand-600 dark:text-brand-300 flex items-center justify-center font-bold text-xl overflow-hidden">
            ${tx.avatar ? `<img src="${escapeHtml(tx.avatar)}" class="w-full h-full object-cover" onerror="this.remove()" />` : escapeHtml(tx.title.charAt(0).toUpperCase())}
          </div>
          <div>
            <h4 class="text-lg font-bold text-gray-900 dark:text-white">${escapeHtml(tx.title)}</h4>
            <p class="text-xs text-gray-500">${escapeHtml(tx.category)} · ${escapeHtml(tx.channel)}</p>
          </div>
        </div>
        <div class="p-4 rounded-2xl bg-gray-50 dark:bg-obsidian-900 flex items-center justify-between">
          <span class="text-xs font-semibold text-gray-500 uppercase">Amount</span>
          <span class="text-2xl font-extrabold ${tx.type === 'income' ? 'text-emerald-600' : 'text-gray-900 dark:text-white'}">
            ${tx.type === 'income' ? '+' : '-'}${formatCurrency(tx.amount)}
          </span>
        </div>
        <div class="space-y-3 text-sm">
          <div class="flex justify-between py-2 border-b border-gray-100 dark:border-gray-800"><span class="text-gray-500">Status</span><span class="font-semibold">${escapeHtml(tx.status)}</span></div>
          <div class="flex justify-between py-2 border-b border-gray-100 dark:border-gray-800"><span class="text-gray-500">Date</span><span class="font-semibold">${escapeHtml(tx.date)}</span></div>
          <div class="flex justify-between py-2 border-b border-gray-100 dark:border-gray-800"><span class="text-gray-500">Source</span><span class="font-semibold">${escapeHtml(tx.source)}</span></div>
          <div class="flex justify-between py-2 border-b border-gray-100 dark:border-gray-800"><span class="text-gray-500">Card</span><span class="font-semibold">${card ? `${escapeHtml(card.label)} **** ${escapeHtml(card.last4)}` : 'N/A'}</span></div>
          <div class="py-2"><span class="text-gray-500 block mb-1">Notes</span><p class="text-gray-800 dark:text-gray-200 bg-gray-50 dark:bg-obsidian-900 p-3 rounded-xl text-xs">${escapeHtml(tx.notes || 'No additional notes.')}</p></div>
        </div>
        <div class="flex items-center gap-3 pt-4">
          <button type="button" onclick="closeDetailDrawer(); openTransactionModal('${tx.id}');" class="flex-1 py-2.5 rounded-full bg-brand-600 hover:bg-brand-700 text-white text-sm font-semibold transition">Edit Transaction</button>
          <button type="button" onclick="closeDetailDrawer(); confirmDeleteTx('${tx.id}');" class="px-4 py-2.5 rounded-full bg-rose-50 dark:bg-rose-950/40 text-rose-600 text-sm font-semibold hover:bg-rose-100 transition">Delete</button>
        </div>
      `;
      document.getElementById('detailDrawerBackdrop').classList.remove('hidden');
      document.getElementById('detailDrawer').classList.remove('translate-x-full');
    }

    function closeDetailDrawer() {
      document.getElementById('detailDrawerBackdrop').classList.add('hidden');
      document.getElementById('detailDrawer').classList.add('translate-x-full');
    }

    function openConfirmModal(title, message, onConfirm) {
      document.getElementById('confirmModalTitle').textContent = title;
      document.getElementById('confirmModalMessage').textContent = message;
      const btn = document.getElementById('confirmModalActionBtn');
      btn.onclick = () => {
        closeModal('confirmModal');
        onConfirm();
      };
      openModal('confirmModal');
    }

    function openSettingsModal() {
      openModal('settingsModal');
    }

    /* =========================================================================
       4. NOTIFICATIONS & GLOBAL SEARCH
       ========================================================================= */
    function renderNotifications() {
      const list = document.getElementById('notifList');
      const unread = appState.notifications.filter(n => !n.read).length;
      const badge = document.getElementById('notifUnreadBadge');
      const dot = document.getElementById('notifDot');
      if (badge) badge.textContent = unread;
      if (dot) dot.classList.toggle('hidden', unread === 0);

      list.innerHTML = appState.notifications.map(n => `
        <div onclick="toggleNotifRead('${n.id}')" class="px-5 py-3.5 cursor-pointer hover:bg-gray-50 dark:hover:bg-obsidian-800/70 transition flex items-start gap-3 ${n.read ? 'opacity-60' : ''}">
          <span class="w-2 h-2 rounded-full mt-1.5 shrink-0 ${n.read ? 'bg-gray-300 dark:bg-gray-600' : 'bg-brand-600'}"></span>
          <div class="flex-1 min-w-0">
            <p class="text-xs font-bold text-gray-900 dark:text-white">${escapeHtml(n.title)}</p>
            <p class="text-xs text-gray-500 dark:text-gray-400 mt-0.5">${escapeHtml(n.body)}</p>
            <span class="text-[10px] text-gray-400 mt-1 inline-block">${escapeHtml(n.time)}</span>
          </div>
        </div>
      `).join('');
    }

    function toggleNotifRead(id) {
      const n = appState.notifications.find(x => x.id === id);
      if (n) {
        n.read = !n.read;
        saveState();
        renderNotifications();
      }
    }

    function markAllNotificationsRead() {
      appState.notifications.forEach(n => n.read = true);
      saveState();
      renderNotifications();
      showToast('All notifications marked as read.', 'success');
    }

    function handleGlobalSearch(query) {
      const dropdown = document.getElementById('globalSearchDropdown');
      const resultsEl = document.getElementById('globalSearchResults');
      const q = query.trim().toLowerCase();
      if (!q) {
        dropdown.classList.add('hidden');
        return;
      }
      const matches = appState.transactions.filter(t =>
        t.title.toLowerCase().includes(q) ||
        t.category.toLowerCase().includes(q) ||
        (t.notes || '').toLowerCase().includes(q)
      ).slice(0, 6);

      if (matches.length === 0) {
        resultsEl.innerHTML = `<div class="p-4 text-xs text-gray-500 text-center">No matching transactions for "${escapeHtml(query)}".</div>`;
      } else {
        resultsEl.innerHTML = matches.map(t => `
          <button type="button" onclick="closeAllDropdowns(); openDetailDrawer('${t.id}');"
            class="w-full text-left px-4 py-3 hover:bg-gray-50 dark:hover:bg-obsidian-800 flex items-center justify-between gap-3 transition">
            <div class="min-w-0">
              <p class="text-xs font-bold text-gray-900 dark:text-white truncate">${escapeHtml(t.title)}</p>
              <p class="text-[11px] text-gray-400">${escapeHtml(t.category)} · ${escapeHtml(t.date)}</p>
            </div>
            <span class="text-xs font-bold shrink-0 ${t.type === 'income' ? 'text-emerald-600' : 'text-gray-800 dark:text-gray-200'}">
              ${t.type === 'income' ? '+' : '-'}${formatCurrency(t.amount)}
            </span>
          </button>
        `).join('');
      }
      dropdown.classList.remove('hidden');
    }

    /* =========================================================================
       5. ANALYTICS VIEW — FILTERING, INTERACTIVE SVG SANKEY & BENTO CHARTS
       ========================================================================= */
    function getFilteredAnalyticsTransactions() {
      return appState.transactions.filter(tx => {
        // Period filter
        if (analyticsFilter.period === 'month' && tx.month !== 'Sep') return false;
        if (analyticsFilter.period === 'Q2' && !['Apr', 'May', 'Jun'].includes(tx.month)) return false;
        if (analyticsFilter.period === 'Q3' && !['Jul', 'Aug', 'Sep'].includes(tx.month)) return false;
        // Card filter
        if (!analyticsFilter.selectedCards.includes(tx.cardId)) return false;
        // Category filter
        if (analyticsFilter.selectedCategory !== 'All categories' && tx.category !== analyticsFilter.selectedCategory) return false;
        return true;
      });
    }

    function renderAnalyticsFilters() {
      // Period Pills
      document.querySelectorAll('.period-pill').forEach(btn => {
        const active = btn.dataset.period === analyticsFilter.period;
        btn.className = `period-pill px-4 py-2 rounded-full text-xs font-semibold transition ${
          active
            ? 'bg-gray-900 dark:bg-brand-600 text-white shadow-sm'
            : 'border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-obsidian-800'
        }`;
      });

      // Cards Checkboxes
      const cardsWrap = document.getElementById('analyticsCardsFilter');
      cardsWrap.innerHTML = appState.cards.map(c => {
        const checked = analyticsFilter.selectedCards.includes(c.id);
        const cardVisual = c.theme === 'gold'
          ? 'bg-gradient-to-br from-amber-300 via-amber-400 to-amber-500 text-gray-900'
          : c.theme === 'emerald'
          ? 'bg-gradient-to-br from-emerald-500 to-teal-700 text-white'
          : 'bg-gradient-to-br from-gray-900 via-brand-700 to-sky-500 text-white';
        return `
          <label class="flex items-center justify-between gap-3 cursor-pointer group">
            <div class="flex items-center gap-3">
              <div class="w-11 h-7 rounded-lg ${cardVisual} p-1.5 flex flex-col justify-between shadow-xs shrink-0">
                <span class="text-[7px] font-extrabold tracking-wider opacity-90">${c.theme === 'gold' ? 'VISA' : 'HERO'}</span>
                <span class="w-2.5 h-1.5 rounded-xs bg-white/60"></span>
              </div>
              <div>
                <p class="text-[11px] text-gray-400 leading-tight">${escapeHtml(c.label)}</p>
                <p class="text-xs font-bold text-gray-900 dark:text-white">**** ${escapeHtml(c.last4)}</p>
              </div>
            </div>
            <input type="checkbox" class="heroes-checkbox" ${checked ? 'checked' : ''} onchange="toggleAnalyticsCard('${c.id}')" />
          </label>
        `;
      }).join('');

      // Category Chips
      const baseCats = ['All categories', 'Food & Drinks', 'Subscription', 'Taxi & Delivery', 'Income', 'Shopping'];
      const extraCats = ['Entertainment', 'Utilities'];
      const cats = analyticsFilter.showMoreCategories ? [...baseCats, ...extraCats] : baseCats;

      const catWrap = document.getElementById('analyticsCategoriesFilter');
      catWrap.innerHTML = cats.map(cat => {
        const active = analyticsFilter.selectedCategory === cat;
        return `
          <button type="button" onclick="setAnalyticsCategory('${escapeHtml(cat)}')"
            class="px-3.5 py-1.5 rounded-full text-xs font-semibold transition ${
              active
                ? 'bg-gray-900 dark:bg-brand-600 text-white shadow-sm'
                : 'border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-300 hover:border-brand-400'
            }">${escapeHtml(cat)}</button>
        `;
      }).join('') + `
        <button type="button" onclick="toggleShowMoreCategories()" class="px-2 py-1.5 text-xs font-semibold text-gray-600 dark:text-gray-300 underline hover:text-brand-600">
          ${analyticsFilter.showMoreCategories ? 'Show less' : 'Show more'}
        </button>
      `;
    }

    function setAnalyticsPeriod(period) {
      analyticsFilter.period = period;
      renderAnalyticsView();
      showToast(`Period updated to ${period === 'month' ? 'Current Month (Sep)' : period.toUpperCase()}.`, 'info');
    }

    function toggleAnalyticsCard(cardId) {
      const idx = analyticsFilter.selectedCards.indexOf(cardId);
      if (idx >= 0) {
        if (analyticsFilter.selectedCards.length === 1) {
          showToast('At least one card must remain selected.', 'warning');
          renderAnalyticsFilters();
          return;
        }
        analyticsFilter.selectedCards.splice(idx, 1);
      } else {
        analyticsFilter.selectedCards.push(cardId);
      }
      renderAnalyticsView();
    }

    function setAnalyticsCategory(cat) {
      analyticsFilter.selectedCategory = cat;
      renderAnalyticsView();
    }

    function toggleShowMoreCategories() {
      analyticsFilter.showMoreCategories = !analyticsFilter.showMoreCategories;
      renderAnalyticsFilters();
    }

    function resetAnalyticsFilters() {
      analyticsFilter.period = 'month';
      analyticsFilter.selectedCards = appState.cards.map(c => c.id);
      analyticsFilter.selectedCategory = 'All categories';
      document.getElementById('customPeriodSelect').value = 'all';
      renderAnalyticsView();
      showToast('Analytics filters reset.', 'info');
    }

    function toggleFiltersCard() {
      const body = document.getElementById('filtersCardBody');
      const icon = document.getElementById('filterChevronIcon');
      body.classList.toggle('hidden');
      icon.classList.toggle('rotate-180');
    }

    function setDiagramMode(mode, label) {
      analyticsFilter.diagramMode = mode;
      document.getElementById('diagramModeLabel').textContent = label;
      closeAllDropdowns();
      renderSankeyOrAlternate();
    }

    function setReportTab(tab) {
      analyticsFilter.reportTab = tab;
      document.querySelectorAll('.report-tab').forEach(btn => {
        const active = btn.dataset.reportTab === tab;
        btn.className = `report-tab px-5 py-2 rounded-full text-xs sm:text-sm font-semibold transition ${
          active
            ? 'bg-white dark:bg-obsidian-950 text-gray-900 dark:text-white shadow-sm'
            : 'text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
        }`;
      });
      renderAnalyticsCharts();
    }

    /* ----- TRUE INTERACTIVE SVG SANKEY DIAGRAM ----- */
    function renderSankeyOrAlternate() {
      const sankeyCont = document.getElementById('sankeyViewContainer');
      const breakCont = document.getElementById('breakdownViewContainer');
      const barsCont = document.getElementById('barsViewContainer');

      sankeyCont.classList.toggle('hidden', analyticsFilter.diagramMode !== 'sankey');
      breakCont.classList.toggle('hidden', analyticsFilter.diagramMode !== 'breakdown');
      barsCont.classList.toggle('hidden', analyticsFilter.diagramMode !== 'bars');

      const filtered = getFilteredAnalyticsTransactions().filter(t => t.type === 'expense');

      if (analyticsFilter.diagramMode === 'sankey') {
        renderSankeySVG(filtered);
      } else if (analyticsFilter.diagramMode === 'breakdown') {
        renderFlowBreakdown(filtered);
      } else {
        renderCategoryBarsChart(filtered);
      }
    }

    function renderSankeySVG(expenses) {
      const svg = document.getElementById('sankeySvg');
      const isDark = document.documentElement.classList.contains('dark');
      const totalExp = expenses.reduce((s, t) => s + t.amount, 0) || 1;

      // 1. Sources
      const ownTotal = expenses.filter(t => t.source === 'Own money').reduce((s, t) => s + t.amount, 0);
      const creditTotal = expenses.filter(t => t.source === 'Credit money').reduce((s, t) => s + t.amount, 0);
      const sources = [
        { id: 'Own money', label: 'Own money', val: ownTotal, color: '#6366F1', textColor: '#FFFFFF' },
        { id: 'Credit money', label: 'Credit money', val: creditTotal, color: isDark ? '#334155' : '#111827', textColor: '#FFFFFF' }
      ].filter(s => s.val > 0);

      // 2. Cards
      const cardsData = appState.cards
        .filter(c => analyticsFilter.selectedCards.includes(c.id))
        .map((c, i) => ({
          id: c.id,
          label: `Card * ${c.last4}`,
          val: expenses.filter(t => t.cardId === c.id).reduce((s, t) => s + t.amount, 0),
          color: i === 0 ? '#4F46E5' : '#2563EB'
        }))
        .filter(c => c.val > 0);

      // 3. Expense Categories
      const catOrder = ['Food & Drinks', 'Entertainment', 'Utilities', 'Shopping', 'Subscription', 'Taxi & Delivery'];
      const catColors = ['#38BDF8', '#0EA5E9', '#6366F1', '#4F46E5', '#F59E0B', '#10B981'];
      const catsData = catOrder
        .map((cat, idx) => ({
          id: cat,
          label: cat,
          val: expenses.filter(t => t.category === cat).reduce((s, t) => s + t.amount, 0),
          color: catColors[idx % catColors.length]
        }))
        .filter(c => c.val > 0);

      if (expenses.length === 0) {
        svg.innerHTML = `<text x="440" y="195" text-anchor="middle" fill="${isDark ? '#9CA3AF' : '#6B7280'}" font-size="15" font-weight="600">No expense flows match the current filters.</text>`;
        return;
      }

      // Layout geometry
      const topY = 36;
      const availH = 335;
      const nodeW = 30;
      const x1 = 10, x2 = 285, x3 = 520;

      function layoutNodes(items, gap) {
        const sum = items.reduce((s, i) => s + i.val, 0) || 1;
        const usableH = availH - gap * Math.max(0, items.length - 1);
        let y = topY;
        return items.map(item => {
          const h = Math.max(26, (item.val / sum) * usableH);
          const node = { ...item, y, h, pct: Math.round((item.val / sum) * 100), outOffset: y, inOffset: y };
          y += h + gap;
          return node;
        });
      }

      const col1 = layoutNodes(sources, 18);
      const col2 = layoutNodes(cardsData, 16);
      const col3 = layoutNodes(catsData, 10);

      // Build SVG Defs (Diagonal Stripes + Gradients)
      let svgParts = [`
        <defs>
          <pattern id="diagStripes" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <line x1="0" y1="0" x2="0" y2="8" stroke="rgba(255,255,255,0.22)" stroke-width="3" />
          </pattern>
          <linearGradient id="gradIndigo" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stop-color="#6366F1" stop-opacity="0.32" />
            <stop offset="100%" stop-color="#4F46E5" stop-opacity="0.22" />
          </linearGradient>
          <linearGradient id="gradDark" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stop-color="#475569" stop-opacity="0.28" />
            <stop offset="100%" stop-color="#2563EB" stop-opacity="0.24" />
          </linearGradient>
          <linearGradient id="gradFlowRight" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stop-color="#4F46E5" stop-opacity="0.22" />
            <stop offset="100%" stop-color="#38BDF8" stop-opacity="0.34" />
          </linearGradient>
        </defs>
      `];

      // Column Headers
      const hdrFill = isDark ? '#9CA3AF' : '#6B7280';
      svgParts.push(`
        <text x="${x1}" y="16" fill="${hdrFill}" font-size="11" font-weight="600">1. Source</text>
        <text x="${x2}" y="16" fill="${hdrFill}" font-size="11" font-weight="600">2. Cards</text>
        <text x="${x3}" y="16" fill="${hdrFill}" font-size="11" font-weight="600">3. Expenses</text>
      `);

      // Links Col1 -> Col2
      col1.forEach(sNode => {
        col2.forEach(cNode => {
          const flowVal = expenses
            .filter(t => t.source === sNode.id && t.cardId === cNode.id)
            .reduce((s, t) => s + t.amount, 0);
          if (flowVal <= 0) return;
          const h1 = (flowVal / sNode.val) * sNode.h;
          const h2 = (flowVal / cNode.val) * cNode.h;
          const y1Top = sNode.outOffset;
          const y2Top = cNode.inOffset;
          sNode.outOffset += h1;
          cNode.inOffset += h2;

          const mx = (x1 + nodeW + x2) / 2;
          const d = `M ${x1 + nodeW} ${y1Top} C ${mx} ${y1Top}, ${mx} ${y2Top}, ${x2} ${y2Top} L ${x2} ${y2Top + h2} C ${mx} ${y2Top + h2}, ${mx} ${y1Top + h1}, ${x1 + nodeW} ${y1Top + h1} Z`;
          const fill = sNode.id === 'Own money' ? 'url(#gradIndigo)' : 'url(#gradDark)';
          svgParts.push(`
            <path d="${d}" fill="${fill}" class="sankey-link"
              data-group="${escapeHtml(sNode.id)}|${escapeHtml(cNode.id)}"
              onmouseenter="highlightSankey(event, '${escapeHtml(sNode.label)} → ${escapeHtml(cNode.label)}', '${formatCurrency(flowVal)}', '${Math.round((flowVal / totalExp) * 100)}% of total flow', '${escapeHtml(sNode.id)}')"
              onmousemove="moveSankeyTooltip(event)"
              onmouseleave="resetSankeyHighlight()" />
          `);
        });
      });

      // Links Col2 -> Col3
      col2.forEach(cNode => {
        col3.forEach(eNode => {
          const flowVal = expenses
            .filter(t => t.cardId === cNode.id && t.category === eNode.id)
            .reduce((s, t) => s + t.amount, 0);
          if (flowVal <= 0) return;
          const h1 = (flowVal / cNode.val) * cNode.h;
          const h2 = (flowVal / eNode.val) * eNode.h;
          const y1Top = cNode.outOffset;
          const y2Top = eNode.inOffset;
          cNode.outOffset += h1;
          eNode.inOffset += h2;

          const mx = (x2 + nodeW + x3) / 2;
          const d = `M ${x2 + nodeW} ${y1Top} C ${mx} ${y1Top}, ${mx} ${y2Top}, ${x3} ${y2Top} L ${x3} ${y2Top + h2} C ${mx} ${y2Top + h2}, ${mx} ${y1Top + h1}, ${x2 + nodeW} ${y1Top + h1} Z`;
          svgParts.push(`
            <path d="${d}" fill="url(#gradFlowRight)" class="sankey-link"
              data-group="${escapeHtml(cNode.id)}|${escapeHtml(eNode.id)}"
              onmouseenter="highlightSankey(event, '${escapeHtml(cNode.label)} → ${escapeHtml(eNode.label)}', '${formatCurrency(flowVal)}', '${Math.round((flowVal / totalExp) * 100)}% of total flow', '${escapeHtml(eNode.id)}')"
              onmousemove="moveSankeyTooltip(event)"
              onmouseleave="resetSankeyHighlight()"
              onclick="setAnalyticsCategory('${escapeHtml(eNode.id)}')" />
          `);
        });
      });

      const cardBg = isDark ? '#1A2338' : '#FFFFFF';
      const cardStroke = isDark ? '#26324D' : '#F1F5F9';
      const labelMuted = isDark ? '#9CA3AF' : '#6B7280';
      const labelMain = isDark ? '#F9FAFB' : '#111827';

      // Render Column 1 Nodes + Floating Cards
      col1.forEach(n => {
        svgParts.push(`
          <g class="sankey-node" data-group="${escapeHtml(n.id)}"
            onmouseenter="highlightSankey(event, '${escapeHtml(n.label)}', '${formatCurrency(n.val)}', '${n.pct}% of funding sources', '${escapeHtml(n.id)}')"
            onmousemove="moveSankeyTooltip(event)" onmouseleave="resetSankeyHighlight()">
            <rect x="${x1}" y="${n.y}" width="${nodeW}" height="${n.h}" rx="8" fill="${n.color}" />
            <text x="${x1 + nodeW / 2}" y="${n.y + 20}" text-anchor="middle" fill="#FFFFFF" font-size="10" font-weight="700">${n.pct}%</text>
            <rect x="${x1 + nodeW + 10}" y="${n.y + 4}" width="118" height="46" rx="10" fill="${cardBg}" stroke="${cardStroke}" />
            <text x="${x1 + nodeW + 20}" y="${n.y + 21}" fill="${labelMuted}" font-size="10" font-weight="500">${escapeHtml(n.label)}</text>
            <text x="${x1 + nodeW + 20}" y="${n.y + 39}" fill="${labelMain}" font-size="13" font-weight="800">${formatCurrency(n.val)}</text>
          </g>
        `);
      });

      // Render Column 2 Nodes (with Diagonal Stripes)
      col2.forEach((n, idx) => {
        svgParts.push(`
          <g class="sankey-node" data-group="${escapeHtml(n.id)}"
            onmouseenter="highlightSankey(event, '${escapeHtml(n.label)}', '${formatCurrency(n.val)}', '${n.pct}% of card spend', '${escapeHtml(n.id)}')"
            onmousemove="moveSankeyTooltip(event)" onmouseleave="resetSankeyHighlight()">
            <rect x="${x2}" y="${n.y}" width="${nodeW}" height="${n.h}" rx="8" fill="${n.color}" />
            <rect x="${x2}" y="${n.y}" width="${nodeW}" height="${n.h}" rx="8" fill="url(#diagStripes)" />
            <text x="${x2 + nodeW / 2}" y="${n.y + 20}" text-anchor="middle" fill="#FFFFFF" font-size="10" font-weight="700">${n.pct}%</text>
            ${idx === 1 || col2.length === 1 ? `
              <rect x="${x2 + nodeW + 10}" y="${n.y + 4}" width="115" height="46" rx="10" fill="${cardBg}" stroke="${cardStroke}" />
              <text x="${x2 + nodeW + 20}" y="${n.y + 21}" fill="${labelMuted}" font-size="10" font-weight="500">${escapeHtml(n.label)}</text>
              <text x="${x2 + nodeW + 20}" y="${n.y + 39}" fill="${labelMain}" font-size="13" font-weight="800">${formatCurrency(n.val)}</text>
            ` : ''}
          </g>
        `);
      });

      // Render Column 3 Nodes + Right Labels
      col3.forEach(n => {
        const showCard = n.h >= 34;
        svgParts.push(`
          <g class="sankey-node" data-group="${escapeHtml(n.id)}"
            onmouseenter="highlightSankey(event, '${escapeHtml(n.label)}', '${formatCurrency(n.val)}', '${n.pct}% of expenses (Click to filter)', '${escapeHtml(n.id)}')"
            onmousemove="moveSankeyTooltip(event)" onmouseleave="resetSankeyHighlight()"
            onclick="setAnalyticsCategory('${escapeHtml(n.id)}')">
            <rect x="${x3}" y="${n.y}" width="${nodeW}" height="${n.h}" rx="8" fill="${n.color}" />
            <rect x="${x3}" y="${n.y}" width="${nodeW}" height="${n.h}" rx="8" fill="url(#diagStripes)" />
            <text x="${x3 + nodeW / 2}" y="${n.y + Math.min(20, n.h / 2 + 4)}" text-anchor="middle" fill="#FFFFFF" font-size="10" font-weight="700">${n.pct}%</text>
            ${showCard ? `
              <rect x="${x3 + nodeW + 10}" y="${n.y}" width="132" height="${Math.min(46, Math.max(36, n.h))}" rx="10" fill="${cardBg}" stroke="${cardStroke}" />
              <text x="${x3 + nodeW + 20}" y="${n.y + 16}" fill="${labelMuted}" font-size="10" font-weight="500">${escapeHtml(n.label)}</text>
              <text x="${x3 + nodeW + 20}" y="${n.y + 33}" fill="${labelMain}" font-size="12.5" font-weight="800">${formatCurrency(n.val)}</text>
            ` : `
              <text x="${x3 + nodeW + 14}" y="${n.y + n.h / 2 + 4}" fill="${labelMain}" font-size="11" font-weight="700">${escapeHtml(n.label)} · ${formatCurrency(n.val)}</text>
            `}
          </g>
        `);
      });

      svg.innerHTML = svgParts.join('');
    }

    function highlightSankey(e, title, amount, sub, groupKey) {
      document.querySelectorAll('#sankeySvg .sankey-link, #sankeySvg .sankey-node').forEach(el => {
        const g = el.getAttribute('data-group') || '';
        if (g.includes(groupKey)) {
          el.classList.add('sankey-highlighted');
          el.classList.remove('sankey-dimmed');
        } else {
          el.classList.add('sankey-dimmed');
          el.classList.remove('sankey-highlighted');
        }
      });
      const tip = document.getElementById('sankeyTooltip');
      tip.innerHTML = `
        <p class="font-bold text-white text-xs">${escapeHtml(title)}</p>
        <p class="text-base font-extrabold text-amber-400 mt-0.5">${escapeHtml(amount)}</p>
        <p class="text-[11px] text-gray-300 mt-0.5">${escapeHtml(sub)}</p>
      `;
      tip.classList.remove('hidden');
      moveSankeyTooltip(e);
    }

    function moveSankeyTooltip(e) {
      const tip = document.getElementById('sankeyTooltip');
      if (!tip || tip.classList.contains('hidden')) return;
      tip.style.left = Math.min(window.innerWidth - 220, e.clientX + 16) + 'px';
      tip.style.top = Math.max(12, e.clientY - 24) + 'px';
    }

    function resetSankeyHighlight() {
      document.querySelectorAll('#sankeySvg .sankey-link, #sankeySvg .sankey-node').forEach(el => {
        el.classList.remove('sankey-dimmed', 'sankey-highlighted');
      });
      document.getElementById('sankeyTooltip').classList.add('hidden');
    }

    function renderFlowBreakdown(expenses) {
      const cont = document.getElementById('breakdownViewContainer');
      const total = expenses.reduce((s, t) => s + t.amount, 0) || 1;
      const byCat = {};
      expenses.forEach(t => { byCat[t.category] = (byCat[t.category] || 0) + t.amount; });
      const entries = Object.entries(byCat).sort((a, b) => b[1] - a[1]);

      cont.innerHTML = entries.map(([cat, val]) => {
        const pct = Math.round((val / total) * 100);
        return `
          <div class="bg-white dark:bg-obsidian-850 rounded-3xl p-5 shadow-card border border-gray-100 dark:border-gray-800">
            <div class="flex items-center justify-between mb-2">
              <span class="text-sm font-bold text-gray-900 dark:text-white">${escapeHtml(cat)}</span>
              <span class="text-xs font-bold px-2.5 py-0.5 rounded-full bg-brand-50 dark:bg-brand-900/40 text-brand-700 dark:text-brand-300">${pct}%</span>
            </div>
            <p class="text-2xl font-extrabold text-gray-900 dark:text-white mb-3">${formatCurrency(val)}</p>
            <div class="w-full h-2 rounded-full bg-gray-100 dark:bg-obsidian-800 overflow-hidden">
              <div class="h-full rounded-full bg-brand-600" style="width: ${pct}%"></div>
            </div>
          </div>
        `;
      }).join('');
    }

    function renderCategoryBarsChart(expenses) {
      destroyChart('categoryBarsChart');
      const ctx = document.getElementById('categoryBarsChart');
      if (!ctx) return;
      const byCat = {};
      expenses.forEach(t => { byCat[t.category] = (byCat[t.category] || 0) + t.amount; });
      const labels = Object.keys(byCat);
      const data = Object.values(byCat);
      const isDark = document.documentElement.classList.contains('dark');

      chartInstances['categoryBarsChart'] = new Chart(ctx, {
        type: 'bar',
        data: {
          labels,
          datasets: [{
            label: 'Spend ($)',
            data,
            backgroundColor: '#4F46E5',
            borderRadius: 10
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: { legend: { display: false } },
          scales: {
            y: { grid: { color: isDark ? '#1F2937' : '#F3F4F6' }, ticks: { color: isDark ? '#9CA3AF' : '#6B7280' } },
            x: { grid: { display: false }, ticks: { color: isDark ? '#9CA3AF' : '#6B7280' } }
          }
        }
      });
    }

    /* ----- LOWER BENTO REPORT CHARTS ----- */
    function renderAnalyticsCharts() {
      const filtered = getFilteredAnalyticsTransactions();
      const isDark = document.documentElement.classList.contains('dark');

      // 1. Net Monthly Revenue KPI
      const incomeSum = filtered.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0);
      const expenseSum = filtered.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
      let kpiVal = incomeSum - expenseSum;
      let kpiLabel = 'Net Monthly Revenue';
      if (analyticsFilter.reportTab === 'income') { kpiVal = incomeSum; kpiLabel = 'Total Period Income'; }
      if (analyticsFilter.reportTab === 'expenses') { kpiVal = -expenseSum; kpiLabel = 'Total Period Expenses'; }

      document.getElementById('kpiRevenueLabel').textContent = kpiLabel;
      animateCountUp(document.getElementById('kpiRevenueValue'), kpiVal, 'SIGN', '', 2);
      const badgeEl = document.getElementById('kpiRevenueBadge');
      badgeEl.textContent = kpiVal >= 0 ? '+12%' : '-8%';
      badgeEl.className = `px-3 py-1 rounded-full text-xs font-bold text-white shrink-0 ${kpiVal >= 0 ? 'bg-emerald-500' : 'bg-rose-500'}`;

      // 2. Transaction Frequency Line Chart
      destroyChart('txFrequencyChart');
      const freqCtx = document.getElementById('txFrequencyChart');
      const months = ['Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep'];
      const counts = months.map((m, idx) => {
        const base = [34, 42, 38, 46, 47, 55][idx];
        const liveDelta = appState.transactions.filter(t => t.month === m).length;
        return base + Math.max(0, liveDelta - 2);
      });
      document.getElementById('freqCalloutBadge').textContent = counts[counts.length - 1];

      if (freqCtx) {
        chartInstances['txFrequencyChart'] = new Chart(freqCtx, {
          type: 'line',
          data: {
            labels: months,
            datasets: [{
              label: 'Transactions',
              data: counts,
              borderColor: '#4F46E5',
              borderWidth: 2.5,
              tension: 0.45,
              fill: false,
              pointRadius: [0, 0, 0, 0, 0, 6],
              pointHoverRadius: 7,
              pointBackgroundColor: '#FFFFFF',
              pointBorderColor: '#4F46E5',
              pointBorderWidth: 3
            }]
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
              legend: { display: false },
              tooltip: {
                backgroundColor: '#111827',
                padding: 10,
                cornerRadius: 10,
                displayColors: false
              }
            },
            scales: {
              x: { display: false },
              y: { display: false, min: 20 }
            }
          }
        });
      }

      // Frequency Rows
      const freqRowsEl = document.getElementById('txFrequencyRows');
      const rowMonths = [
        { name: 'September', inc: 7, exp: 48 },
        { name: 'August', inc: 2, exp: 45 },
        { name: 'July', inc: 5, exp: 41 }
      ];
      freqRowsEl.innerHTML = rowMonths.map(r => `
        <div class="flex items-center justify-between py-1 px-2 rounded-xl hover:bg-gray-50 dark:hover:bg-obsidian-800 transition cursor-pointer" onclick="showToast('${r.name}: ${r.inc} incoming, ${r.exp} outgoing transactions.', 'info')">
          <span class="font-medium text-gray-600 dark:text-gray-300">${r.name}</span>
          <div class="flex items-center gap-4 font-bold">
            <span class="text-gray-900 dark:text-white">${r.inc} <span class="text-emerald-500">↗</span></span>
            <span class="text-gray-900 dark:text-white">${r.exp} <span class="text-rose-500">↘</span></span>
          </div>
        </div>
      `).join('');

      // 3. Expense Sources Donut Chart
      destroyChart('expenseSourcesChart');
      const donutCtx = document.getElementById('expenseSourcesChart');
      const channels = ['Online purchase', 'In-store shopping', 'Subscriptions', 'Transfers'];
      const expOnly = filtered.filter(t => t.type === 'expense');
      const channelTotals = channels.map(ch => expOnly.filter(t => t.channel === ch).reduce((s, t) => s + t.amount, 0));
      const sumCh = channelTotals.reduce((a, b) => a + b, 0) || 1;
      const channelPcts = channelTotals.map(v => Math.round((v / sumCh) * 100));

      document.getElementById('expenseSourcesTotal').textContent = expOnly.length;
      document.getElementById('donutCalloutBadge').textContent = `${channelPcts[0] || 0}%`;

      if (donutCtx) {
        chartInstances['expenseSourcesChart'] = new Chart(donutCtx, {
          type: 'doughnut',
          data: {
            labels: channels,
            datasets: [{
              data: channelTotals.some(v => v > 0) ? channelTotals : [42, 21, 19, 18],
              backgroundColor: [
                '#F59E0B',
                isDark ? '#26324D' : '#E5E7EB',
                isDark ? '#334155' : '#D1D5DB',
                isDark ? '#1E293B' : '#CBD5E1'
              ],
              borderColor: isDark ? '#131A2A' : '#FFFFFF',
              borderWidth: 5,
              hoverOffset: 6
            }]
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            cutout: '62%',
            plugins: {
              legend: { display: false },
              tooltip: {
                backgroundColor: '#111827',
                padding: 10,
                cornerRadius: 12,
                callbacks: {
                  label: ctx => ` ${ctx.label}: ${formatCurrency(ctx.raw)}`
                }
              }
            }
          }
        });
      }

      document.getElementById('expenseSourcesList').innerHTML = channels.map((ch, i) => `
        <div class="flex items-center justify-between text-xs sm:text-sm">
          <span class="flex items-center gap-2 text-gray-600 dark:text-gray-300 font-medium">
            <span class="w-2.5 h-2.5 rounded-full ${i === 0 ? 'bg-amber-500' : 'bg-gray-300 dark:bg-gray-600'}"></span>
            ${ch}
          </span>
          <span class="font-bold text-gray-900 dark:text-white">${channelPcts[i]}%</span>
        </div>
      `).join('');

      // 4. Monthly Balance Combo Bar + Line Chart
      destroyChart('monthlyBalanceChart');
      const balCtx = document.getElementById('monthlyBalanceChart');
      const balData = [36, 58, 30, 52, 78, 49];
      const trendData = [28, 52, 24, 44, 56, 40];
      const activeIdx = months.indexOf(analyticsFilter.selectedBalanceMonth);
      document.getElementById('balancePeakBadge').textContent = `$${balData[activeIdx >= 0 ? activeIdx : 4]}K`;

      if (balCtx) {
        chartInstances['monthlyBalanceChart'] = new Chart(balCtx, {
          type: 'bar',
          data: {
            labels: months,
            datasets: [
              {
                type: 'line',
                label: 'Net Trend ($K)',
                data: trendData,
                borderColor: '#06B6D4',
                borderWidth: 2.2,
                tension: 0.35,
                pointRadius: 4,
                pointBackgroundColor: '#FFFFFF',
                pointBorderColor: '#06B6D4',
                pointBorderWidth: 2,
                order: 1
              },
              {
                type: 'bar',
                label: 'Balance ($K)',
                data: balData,
                backgroundColor: months.map((m, i) => i === (activeIdx >= 0 ? activeIdx : 4) ? '#4F46E5' : (isDark ? '#26324D' : '#C7D2FE')),
                borderRadius: 10,
                borderSkipped: false,
                barPercentage: 0.72,
                order: 2
              }
            ]
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            onClick: (evt, elements) => {
              if (elements.length > 0) {
                const idx = elements[0].index;
                analyticsFilter.selectedBalanceMonth = months[idx];
                renderAnalyticsCharts();
                showToast(`Selected ${months[idx]} balance: $${balData[idx]}K`, 'info');
              }
            },
            plugins: {
              legend: { display: false },
              tooltip: {
                backgroundColor: '#111827',
                padding: 10,
                cornerRadius: 12,
                callbacks: { label: ctx => ` ${ctx.dataset.label}: $${ctx.raw}K` }
              }
            },
            scales: {
              y: {
                min: 0,
                max: 85,
                grid: { color: isDark ? '#1F2937' : '#F3F4F6' },
                border: { display: false },
                ticks: {
                  stepSize: 20,
                  color: isDark ? '#9CA3AF' : '#9CA3AF',
                  callback: v => v === 0 ? '0' : `$${v}K`
                }
              },
              x: {
                grid: { display: false },
                border: { display: false },
                ticks: { color: isDark ? '#9CA3AF' : '#6B7280', font: { weight: '600' } }
              }
            }
          }
        });
      }

      // Monthly Balance Summary Rows
      const sepInc = appState.transactions.filter(t => t.month === 'Sep' && t.type === 'income').reduce((s, t) => s + t.amount, 0);
      const sepExp = appState.transactions.filter(t => t.month === 'Sep' && t.type === 'expense').reduce((s, t) => s + t.amount, 0);
      const augInc = appState.transactions.filter(t => t.month === 'Aug' && t.type === 'income').reduce((s, t) => s + t.amount, 0);
      const augExp = appState.transactions.filter(t => t.month === 'Aug' && t.type === 'expense').reduce((s, t) => s + t.amount, 0);

      document.getElementById('monthlyBalanceRows').innerHTML = `
        <div class="flex items-center justify-between text-xs sm:text-sm">
          <span class="font-medium text-gray-500 dark:text-gray-400">September</span>
          <div class="flex items-center gap-6 font-bold">
            <span class="text-gray-900 dark:text-white">+${formatCurrency(sepInc)}</span>
            <span class="text-gray-900 dark:text-white">-${formatCurrency(sepExp)}</span>
          </div>
        </div>
        <div class="flex items-center justify-between text-xs sm:text-sm">
          <span class="font-medium text-gray-500 dark:text-gray-400">August</span>
          <div class="flex items-center gap-6 font-bold">
            <span class="text-gray-900 dark:text-white">+${formatCurrency(augInc)}</span>
            <span class="text-gray-900 dark:text-white">-${formatCurrency(augExp)}</span>
          </div>
        </div>
      `;
    }

    function renderAnalyticsView() {
      renderAnalyticsFilters();
      setReportTab(analyticsFilter.reportTab);
      renderSankeyOrAlternate();
    }

    /* =========================================================================
       6. DASHBOARD VIEW
       ========================================================================= */
    function renderDashboardView() {
      const totalInc = appState.transactions.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0);
      const totalExp = appState.transactions.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
      const netBal = totalInc - totalExp;
      const savingsRate = totalInc > 0 ? Math.round((netBal / totalInc) * 100) : 0;

      const kpis = [
        { id: 'spk1', label: 'Total Net Balance', val: formatCurrency(netBal), badge: '+14.2%', color: '#4F46E5', data: [42, 48, 45, 58, 65, 78] },
        { id: 'spk2', label: 'Total Income', val: formatCurrency(totalInc), badge: '+9.8%', color: '#10B981', data: [8, 11, 9, 10, 12, 15] },
        { id: 'spk3', label: 'Total Expenses', val: formatCurrency(totalExp), badge: '-3.1%', color: '#F59E0B', data: [6, 8, 7, 9, 8, 12] },
        { id: 'spk4', label: 'Net Savings Rate', val: `${savingsRate}%`, badge: '+4.5%', color: '#06B6D4', data: [22, 26, 24, 30, 34, Math.max(10, savingsRate)] }
      ];

      document.getElementById('dashboardKpiGrid').innerHTML = kpis.map(k => `
        <div class="bg-white dark:bg-obsidian-850 rounded-3xl p-5 shadow-card border border-gray-100 dark:border-gray-800 hover-lift">
          <div class="flex items-center justify-between mb-2">
            <span class="text-xs font-semibold text-gray-500 dark:text-gray-400">${k.label}</span>
            <span class="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-50 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400">${k.badge}</span>
          </div>
          <p class="text-2xl font-extrabold text-gray-900 dark:text-white mb-3">${k.val}</p>
          <div class="h-10"><canvas id="${k.id}"></canvas></div>
        </div>
      `).join('');

      kpis.forEach(k => {
        destroyChart(k.id);
        const ctx = document.getElementById(k.id);
        if (!ctx) return;
        chartInstances[k.id] = new Chart(ctx, {
          type: 'line',
          data: {
            labels: ['Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep'],
            datasets: [{ data: k.data, borderColor: k.color, borderWidth: 2, tension: 0.4, pointRadius: 0, fill: false }]
          },
          options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false }, tooltip: { enabled: false } }, scales: { x: { display: false }, y: { display: false } } }
        });
      });

      // Cashflow Area Chart
      destroyChart('dashboardCashflowChart');
      const cfCtx = document.getElementById('dashboardCashflowChart');
      const months = ['Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep'];
      const incByM = months.map(m => appState.transactions.filter(t => t.month === m && t.type === 'income').reduce((s, t) => s + t.amount, 0));
      const expByM = months.map(m => appState.transactions.filter(t => t.month === m && t.type === 'expense').reduce((s, t) => s + t.amount, 0));
      const isDark = document.documentElement.classList.contains('dark');

      if (cfCtx) {
        chartInstances['dashboardCashflowChart'] = new Chart(cfCtx, {
          type: 'line',
          data: {
            labels: months,
            datasets: [
              { label: 'Income', data: incByM, borderColor: '#4F46E5', backgroundColor: 'rgba(79,70,229,0.12)', fill: true, tension: 0.4, borderWidth: 2.5 },
              { label: 'Expenses', data: expByM, borderColor: '#F59E0B', backgroundColor: 'rgba(245,158,11,0.10)', fill: true, tension: 0.4, borderWidth: 2.5 }
            ]
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { display: false } },
            scales: {
              y: { grid: { color: isDark ? '#1F2937' : '#F3F4F6' }, ticks: { color: isDark ? '#9CA3AF' : '#6B7280' } },
              x: { grid: { display: false }, ticks: { color: isDark ? '#9CA3AF' : '#6B7280' } }
            }
          }
        });
      }

      // My Cards Showcase
      document.getElementById('dashboardCardsList').innerHTML = appState.cards.map(c => {
        const bg = c.theme === 'gold'
          ? 'from-amber-400 via-amber-500 to-orange-500 text-gray-950'
          : c.theme === 'emerald'
          ? 'from-emerald-500 to-teal-700 text-white'
          : 'from-gray-900 via-brand-700 to-indigo-900 text-white';
        return `
          <div class="rounded-2xl p-4 bg-gradient-to-br ${bg} shadow-md relative overflow-hidden ${c.frozen ? 'opacity-60 grayscale' : ''}">
            <div class="flex items-center justify-between mb-6">
              <span class="text-xs font-bold uppercase tracking-wider opacity-85">${escapeHtml(c.label)}</span>
              <span class="text-xs font-extrabold">${c.frozen ? 'FROZEN' : 'HEROES'}</span>
            </div>
            <p class="text-base font-bold tracking-widest mb-3">•••• •••• •••• ${escapeHtml(c.last4)}</p>
            <div class="flex items-center justify-between text-xs">
              <span class="opacity-80">Elena Vance</span>
              <button type="button" onclick="toggleFreezeCard('${c.id}')" class="px-2.5 py-1 rounded-full bg-black/20 hover:bg-black/30 text-white font-semibold transition">
                ${c.frozen ? 'Unfreeze' : 'Freeze'}
              </button>
            </div>
          </div>
        `;
      }).join('');

      // Recent Transactions
      const recent = [...appState.transactions].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 6);
      document.getElementById('dashboardRecentTxBody').innerHTML = recent.map(t => {
        const card = appState.cards.find(c => c.id === t.cardId);
        return `
          <tr onclick="openDetailDrawer('${t.id}')" class="hover:bg-gray-50 dark:hover:bg-obsidian-800/60 cursor-pointer transition">
            <td class="py-3 px-3 font-semibold text-gray-900 dark:text-white">${escapeHtml(t.title)}</td>
            <td class="py-3 px-3 text-gray-500 dark:text-gray-400">${escapeHtml(t.category)}</td>
            <td class="py-3 px-3 text-gray-500 dark:text-gray-400">**** ${card ? escapeHtml(card.last4) : '0000'}</td>
            <td class="py-3 px-3 text-gray-500 dark:text-gray-400">${escapeHtml(t.date)}</td>
            <td class="py-3 px-3">${renderStatusPill(t.status)}</td>
            <td class="py-3 px-3 text-right font-bold ${t.type === 'income' ? 'text-emerald-600' : 'text-gray-900 dark:text-white'}">${t.type === 'income' ? '+' : '-'}${formatCurrency(t.amount)}</td>
          </tr>
        `;
      }).join('');
    }

    function openCardModal() {
      document.getElementById('cardInputLabel').value = '';
      document.getElementById('cardInputLast4').value = '';
      openModal('cardModal');
    }

    function saveCardForm(e) {
      e.preventDefault();
      const label = document.getElementById('cardInputLabel').value.trim();
      const last4 = document.getElementById('cardInputLast4').value.trim();
      const theme = document.getElementById('cardInputTheme').value;
      if (!label || !/^\d{4}$/.test(last4)) return;
      const newCard = { id: 'card-' + Date.now(), label, last4, theme, frozen: false, limit: 10000 };
      appState.cards.push(newCard);
      analyticsFilter.selectedCards.push(newCard.id);
      saveState();
      closeModal('cardModal');
      renderAll();
      showToast(`Card **** ${last4} added to Heroes.`, 'success');
    }

    function toggleFreezeCard(cardId) {
      const card = appState.cards.find(c => c.id === cardId);
      if (!card) return;
      card.frozen = !card.frozen;
      saveState();
      renderDashboardView();
      showToast(`Card **** ${card.last4} ${card.frozen ? 'frozen' : 'unfrozen'}.`, 'info');
    }

    /* =========================================================================
       7. TRANSACTIONS VIEW — FULL CRUD, SORTING, PAGINATION, BULK ACTIONS
       ========================================================================= */
    function renderStatusPill(status, txId = null) {
      const styles = {
        Completed: 'bg-emerald-50 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300',
        Pending: 'bg-amber-50 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300',
        Flagged: 'bg-rose-50 dark:bg-rose-900/30 text-rose-700 dark:text-rose-300'
      };
      const clickAttr = txId ? `onclick="event.stopPropagation(); cycleTxStatus('${txId}')"` : '';
      return `<span ${clickAttr} title="${txId ? 'Click to cycle status' : ''}" class="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-bold ${styles[status] || styles.Completed} ${txId ? 'cursor-pointer hover:opacity-80' : ''}">${escapeHtml(status)}</span>`;
    }

    function populateCardSelects() {
      const filterSel = document.getElementById('txCardFilter');
      const formSel = document.getElementById('txInputCard');
      const opts = appState.cards.map(c => `<option value="${c.id}">${escapeHtml(c.label)} **** ${escapeHtml(c.last4)}</option>`).join('');
      if (filterSel) filterSel.innerHTML = `<option value="all">All Cards</option>${opts}`;
      if (formSel) formSel.innerHTML = opts;
    }

    function renderTransactionsView() {
      populateCardSelects();
      renderTransactionsTable();
    }

    function renderTransactionsTable() {
      const q = (document.getElementById('txSearchInput')?.value || '').trim().toLowerCase();
      const cat = document.getElementById('txCategoryFilter')?.value || 'all';
      const type = document.getElementById('txTypeFilter')?.value || 'all';
      const cardId = document.getElementById('txCardFilter')?.value || 'all';
      const status = document.getElementById('txStatusFilter')?.value || 'all';

      let rows = appState.transactions.filter(t => {
        if (q && !(t.title.toLowerCase().includes(q) || t.category.toLowerCase().includes(q) || (t.notes || '').toLowerCase().includes(q))) return false;
        if (cat !== 'all' && t.category !== cat) return false;
        if (type !== 'all' && t.type !== type) return false;
        if (cardId !== 'all' && t.cardId !== cardId) return false;
        if (status !== 'all' && t.status !== status) return false;
        return true;
      });

      // Sort
      rows.sort((a, b) => {
        let va = a[txState.sortKey], vb = b[txState.sortKey];
        if (txState.sortKey === 'amount') return txState.sortDir === 'asc' ? va - vb : vb - va;
        return txState.sortDir === 'asc' ? String(va).localeCompare(String(vb)) : String(vb).localeCompare(String(va));
      });

      // Update sort icons
      document.querySelectorAll('[data-sort-icon]').forEach(el => {
        const key = el.getAttribute('data-sort-icon');
        el.textContent = key === txState.sortKey ? (txState.sortDir === 'asc' ? '↑' : '↓') : '';
      });

      const total = rows.length;
      const totalPages = Math.max(1, Math.ceil(total / txState.perPage));
      if (txState.page > totalPages) txState.page = totalPages;
      const start = (txState.page - 1) * txState.perPage;
      const pageRows = rows.slice(start, start + txState.perPage);

      const tbody = document.getElementById('txTableBody');
      const emptyEl = document.getElementById('txEmptyState');
      const pagBar = document.getElementById('txPaginationBar');

      if (total === 0) {
        tbody.innerHTML = '';
        emptyEl.classList.remove('hidden');
        pagBar.classList.add('hidden');
      } else {
        emptyEl.classList.add('hidden');
        pagBar.classList.remove('hidden');
        tbody.innerHTML = pageRows.map(t => {
          const card = appState.cards.find(c => c.id === t.cardId);
          const checked = txState.selectedIds.has(t.id);
          return `
            <tr class="hover:bg-gray-50/90 dark:hover:bg-obsidian-800/50 transition">
              <td class="py-3.5 px-3"><input type="checkbox" class="heroes-checkbox" ${checked ? 'checked' : ''} onchange="toggleSelectTx('${t.id}', this.checked)" /></td>
              <td class="py-3.5 px-3">
                <div class="flex items-center gap-3 cursor-pointer" onclick="openDetailDrawer('${t.id}')">
                  <div class="w-9 h-9 rounded-xl bg-brand-50 dark:bg-brand-900/40 text-brand-700 dark:text-brand-300 flex items-center justify-center font-bold text-xs shrink-0 overflow-hidden">
                    ${t.avatar ? `<img src="${escapeHtml(t.avatar)}" class="w-full h-full object-cover" onerror="this.remove()" />` : escapeHtml(t.title.charAt(0).toUpperCase())}
                  </div>
                  <div>
                    <p class="font-bold text-gray-900 dark:text-white">${escapeHtml(t.title)}</p>
                    <p class="text-xs text-gray-400 truncate max-w-[180px]">${escapeHtml(t.notes || t.channel)}</p>
                  </div>
                </div>
              </td>
              <td class="py-3.5 px-3"><span class="px-2.5 py-1 rounded-full text-xs font-semibold bg-gray-100 dark:bg-obsidian-800 text-gray-700 dark:text-gray-300">${escapeHtml(t.category)}</span></td>
              <td class="py-3.5 px-3 text-xs text-gray-500 dark:text-gray-400">
                <p class="font-semibold text-gray-700 dark:text-gray-200">${card ? `**** ${escapeHtml(card.last4)}` : 'N/A'}</p>
                <p>${escapeHtml(t.source)}</p>
              </td>
              <td class="py-3.5 px-3 text-xs text-gray-500 dark:text-gray-400 font-medium">${escapeHtml(t.date)}</td>
              <td class="py-3.5 px-3">${renderStatusPill(t.status, t.id)}</td>
              <td class="py-3.5 px-3 text-right font-extrabold ${t.type === 'income' ? 'text-emerald-600' : 'text-gray-900 dark:text-white'}">
                ${t.type === 'income' ? '+' : '-'}${formatCurrency(t.amount)}
              </td>
              <td class="py-3.5 px-3 text-right">
                <div class="inline-flex items-center gap-1">
                  <button type="button" onclick="openDetailDrawer('${t.id}')" title="View Details" class="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-obsidian-800 text-gray-500"><i data-lucide="eye" class="w-4 h-4"></i></button>
                  <button type="button" onclick="openTransactionModal('${t.id}')" title="Edit" class="p-1.5 rounded-lg hover:bg-brand-50 dark:hover:bg-brand-900/30 text-brand-600"><i data-lucide="pencil" class="w-4 h-4"></i></button>
                  <button type="button" onclick="confirmDeleteTx('${t.id}')" title="Delete" class="p-1.5 rounded-lg hover:bg-rose-50 dark:hover:bg-rose-900/30 text-rose-500"><i data-lucide="trash-2" class="w-4 h-4"></i></button>
                </div>
              </td>
            </tr>
          `;
        }).join('');

        document.getElementById('txRangeInfo').textContent = `Showing ${start + 1}–${Math.min(start + txState.perPage, total)} of ${total} transactions`;
        const pageBtns = [];
        pageBtns.push(`<button type="button" ${txState.page === 1 ? 'disabled' : ''} onclick="txState.page--; renderTransactionsTable();" class="px-3 py-1.5 rounded-xl border border-gray-200 dark:border-gray-700 disabled:opacity-40 font-semibold">Prev</button>`);
        for (let p = 1; p <= totalPages; p++) {
          pageBtns.push(`<button type="button" onclick="txState.page=${p}; renderTransactionsTable();" class="w-8 h-8 rounded-xl font-bold ${p === txState.page ? 'bg-brand-600 text-white' : 'hover:bg-gray-100 dark:hover:bg-obsidian-800'}">${p}</button>`);
        }
        pageBtns.push(`<button type="button" ${txState.page === totalPages ? 'disabled' : ''} onclick="txState.page++; renderTransactionsTable();" class="px-3 py-1.5 rounded-xl border border-gray-200 dark:border-gray-700 disabled:opacity-40 font-semibold">Next</button>`);
        document.getElementById('txPageButtons').innerHTML = pageBtns.join('');
      }

      updateTxBulkBar();
      safeIcons();
    }

    function sortTransactions(key) {
      if (txState.sortKey === key) {
        txState.sortDir = txState.sortDir === 'asc' ? 'desc' : 'asc';
      } else {
        txState.sortKey = key;
        txState.sortDir = 'desc';
      }
      renderTransactionsTable();
    }

    function resetTxFilters() {
      document.getElementById('txSearchInput').value = '';
      document.getElementById('txCategoryFilter').value = 'all';
      document.getElementById('txTypeFilter').value = 'all';
      document.getElementById('txCardFilter').value = 'all';
      document.getElementById('txStatusFilter').value = 'all';
      txState.page = 1;
      renderTransactionsTable();
    }

    function toggleSelectTx(id, checked) {
      if (checked) txState.selectedIds.add(id);
      else txState.selectedIds.delete(id);
      updateTxBulkBar();
    }

    function toggleSelectAllTx(checked) {
      if (checked) appState.transactions.forEach(t => txState.selectedIds.add(t.id));
      else txState.selectedIds.clear();
      renderTransactionsTable();
    }

    function updateTxBulkBar() {
      const bar = document.getElementById('txBulkBar');
      const count = txState.selectedIds.size;
      document.getElementById('txSelectedCount').textContent = count;
      bar.classList.toggle('hidden', count === 0);
    }

    function clearTxSelection() {
      txState.selectedIds.clear();
      document.getElementById('txSelectAll').checked = false;
      renderTransactionsTable();
    }

    function bulkMarkCompleted() {
      appState.transactions.forEach(t => { if (txState.selectedIds.has(t.id)) t.status = 'Completed'; });
      saveState();
      clearTxSelection();
      showToast('Selected transactions marked as Completed.', 'success');
    }

    function bulkDeleteTransactions() {
      const count = txState.selectedIds.size;
      openConfirmModal(`Delete ${count} Transactions?`, 'This will permanently remove the selected transactions and update all charts.', () => {
        appState.transactions = appState.transactions.filter(t => !txState.selectedIds.has(t.id));
        txState.selectedIds.clear();
        saveState();
        renderAll();
        showToast(`${count} transactions deleted.`, 'success');
      });
    }

    function cycleTxStatus(id) {
      const tx = appState.transactions.find(t => t.id === id);
      if (!tx) return;
      const order = ['Completed', 'Pending', 'Flagged'];
      tx.status = order[(order.indexOf(tx.status) + 1) % order.length];
      saveState();
      renderTransactionsTable();
      showToast(`Status updated to ${tx.status}.`, 'info');
    }

    function openTransactionModal(editId = null) {
      populateCardSelects();
      document.getElementById('txErrTitle').classList.add('hidden');
      document.getElementById('txErrAmount').classList.add('hidden');
      document.getElementById('txEditId').value = editId || '';

      if (editId) {
        const tx = appState.transactions.find(t => t.id === editId);
        if (!tx) return;
        document.getElementById('txModalTitle').textContent = 'Edit Transaction';
        document.getElementById('txInputTitle').value = tx.title;
        document.getElementById('txInputAmount').value = tx.amount;
        document.getElementById('txInputType').value = tx.type;
        document.getElementById('txInputCategory').value = tx.category;
        document.getElementById('txInputSource').value = tx.source;
        document.getElementById('txInputCard').value = tx.cardId;
        document.getElementById('txInputChannel').value = tx.channel;
        document.getElementById('txInputDate').value = tx.date;
        document.getElementById('txInputStatus').value = tx.status;
        document.getElementById('txInputAvatar').value = tx.avatar || '';
        document.getElementById('txInputNotes').value = tx.notes || '';
        updateAvatarPreview(tx.avatar || '');
      } else {
        document.getElementById('txModalTitle').textContent = 'Add Transaction';
        document.getElementById('txForm').reset();
        document.getElementById('txInputDate').value = '2026-09-28';
        updateAvatarPreview('');
      }
      openModal('txModal');
    }

    function updateAvatarPreview(url) {
      const img = document.getElementById('txAvatarPreview');
      if (url && url.startsWith('http')) {
        img.src = url;
        img.classList.remove('hidden');
      } else {
        img.classList.add('hidden');
      }
    }

    function saveTransactionForm(e) {
      e.preventDefault();
      const title = document.getElementById('txInputTitle').value.trim();
      const amount = parseFloat(document.getElementById('txInputAmount').value);
      let valid = true;

      if (!title) { document.getElementById('txErrTitle').classList.remove('hidden'); valid = false; }
      else document.getElementById('txErrTitle').classList.add('hidden');

      if (isNaN(amount) || amount <= 0) { document.getElementById('txErrAmount').classList.remove('hidden'); valid = false; }
      else document.getElementById('txErrAmount').classList.add('hidden');

      if (!valid) return;

      const dateVal = document.getElementById('txInputDate').value || '2026-09-28';
      const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
      const monthIdx = parseInt(dateVal.split('-')[1], 10) - 1;
      const month = monthNames[monthIdx] || 'Sep';

      const payload = {
        id: document.getElementById('txEditId').value || ('tx-' + Date.now()),
        title,
        amount,
        type: document.getElementById('txInputType').value,
        category: document.getElementById('txInputCategory').value,
        source: document.getElementById('txInputSource').value,
        cardId: document.getElementById('txInputCard').value,
        channel: document.getElementById('txInputChannel').value,
        date: dateVal,
        month,
        status: document.getElementById('txInputStatus').value,
        avatar: document.getElementById('txInputAvatar').value.trim(),
        notes: document.getElementById('txInputNotes').value.trim()
      };

      const existingIdx = appState.transactions.findIndex(t => t.id === payload.id);
      if (existingIdx >= 0) {
        appState.transactions[existingIdx] = payload;
        showToast('Transaction updated & charts synced.', 'success');
      } else {
        appState.transactions.unshift(payload);
        showToast('New transaction added & charts synced.', 'success');
      }

      saveState();
      closeModal('txModal');
      renderAll();
    }

    function confirmDeleteTx(id) {
      openConfirmModal('Delete Transaction?', 'Are you sure you want to remove this transaction?', () => {
        appState.transactions = appState.transactions.filter(t => t.id !== id);
        txState.selectedIds.delete(id);
        saveState();
        renderAll();
        showToast('Transaction deleted.', 'success');
      });
    }

    /* =========================================================================
       8. HISTORY VIEW — COMPARISON CHART & REPORTS CRUD
       ========================================================================= */
    function renderHistoryView() {
      destroyChart('historyComparisonChart');
      const ctx = document.getElementById('historyComparisonChart');
      const months = ['Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep'];
      const inc = months.map(m => appState.transactions.filter(t => t.month === m && t.type === 'income').reduce((s, t) => s + t.amount, 0));
      const exp = months.map(m => appState.transactions.filter(t => t.month === m && t.type === 'expense').reduce((s, t) => s + t.amount, 0));
      const isDark = document.documentElement.classList.contains('dark');

      if (ctx) {
        chartInstances['historyComparisonChart'] = new Chart(ctx, {
          type: 'bar',
          data: {
            labels: months,
            datasets: [
              { label: 'Income', data: inc, backgroundColor: '#4F46E5', borderRadius: 8 },
              { label: 'Expenses', data: exp, backgroundColor: '#F59E0B', borderRadius: 8 }
            ]
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
              y: { grid: { color: isDark ? '#1F2937' : '#F3F4F6' }, ticks: { color: isDark ? '#9CA3AF' : '#6B7280' } },
              x: { grid: { display: false }, ticks: { color: isDark ? '#9CA3AF' : '#6B7280' } }
            }
          }
        });
      }
      renderHistoryTable();
    }

    function renderHistoryTable() {
      const q = (document.getElementById('reportSearchInput')?.value || '').trim().toLowerCase();
      const status = document.getElementById('reportStatusFilter')?.value || 'all';
      const rows = appState.reports.filter(r => {
        if (q && !r.name.toLowerCase().includes(q)) return false;
        if (status !== 'all' && r.status !== status) return false;
        return true;
      });

      document.getElementById('historyReportsBody').innerHTML = rows.map(r => `
        <tr class="hover:bg-gray-50 dark:hover:bg-obsidian-800/50 transition">
          <td class="py-3.5 px-3"><input type="checkbox" class="heroes-checkbox" ${reportSelectedIds.has(r.id) ? 'checked' : ''} onchange="toggleSelectReport('${r.id}', this.checked)" /></td>
          <td class="py-3.5 px-3 font-bold text-gray-900 dark:text-white">${escapeHtml(r.name)}</td>
          <td class="py-3.5 px-3 text-gray-500 dark:text-gray-400">${escapeHtml(r.period)}</td>
          <td class="py-3.5 px-3"><span class="px-2.5 py-1 rounded-full text-xs font-semibold bg-brand-50 dark:bg-brand-900/30 text-brand-700 dark:text-brand-300">${escapeHtml(r.type)}</span></td>
          <td class="py-3.5 px-3 text-xs text-gray-500">${escapeHtml(r.generated)}</td>
          <td class="py-3.5 px-3"><span class="px-2.5 py-1 rounded-full text-xs font-bold ${r.status === 'Published' ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300' : 'bg-gray-100 text-gray-600 dark:bg-obsidian-800 dark:text-gray-300'}">${escapeHtml(r.status)}</span></td>
          <td class="py-3.5 px-3 text-right">
            <button type="button" onclick="openReportModal('${r.id}')" class="p-1.5 rounded-lg hover:bg-brand-50 text-brand-600" title="Edit"><i data-lucide="pencil" class="w-4 h-4"></i></button>
            <button type="button" onclick="deleteReport('${r.id}')" class="p-1.5 rounded-lg hover:bg-rose-50 text-rose-500" title="Delete"><i data-lucide="trash-2" class="w-4 h-4"></i></button>
          </td>
        </tr>
      `).join('');

      document.getElementById('reportBulkDeleteBtn').classList.toggle('hidden', reportSelectedIds.size === 0);
      safeIcons();
    }

    function openReportModal(editId = null) {
      document.getElementById('reportEditId').value = editId || '';
      if (editId) {
        const r = appState.reports.find(x => x.id === editId);
        if (!r) return;
        document.getElementById('reportModalTitle').textContent = 'Edit Report';
        document.getElementById('reportInputName').value = r.name;
        document.getElementById('reportInputPeriod').value = r.period;
        document.getElementById('reportInputType').value = r.type;
        document.getElementById('reportInputStatus').value = r.status;
      } else {
        document.getElementById('reportModalTitle').textContent = 'Generate New Report';
        document.getElementById('reportInputName').value = '';
      }
      openModal('reportModal');
    }

    function saveReportForm(e) {
      e.preventDefault();
      const name = document.getElementById('reportInputName').value.trim();
      if (!name) return;
      const editId = document.getElementById('reportEditId').value;
      const payload = {
        id: editId || ('rep-' + Date.now()),
        name,
        period: document.getElementById('reportInputPeriod').value,
        type: document.getElementById('reportInputType').value,
        status: document.getElementById('reportInputStatus').value,
        generated: new Date().toISOString().slice(0, 10)
      };
      const idx = appState.reports.findIndex(r => r.id === payload.id);
      if (idx >= 0) appState.reports[idx] = payload;
      else appState.reports.unshift(payload);
      saveState();
      closeModal('reportModal');
      renderHistoryTable();
      showToast('Financial report saved.', 'success');
    }

    function deleteReport(id) {
      openConfirmModal('Delete Report?', 'Remove this saved report from History?', () => {
        appState.reports = appState.reports.filter(r => r.id !== id);
        reportSelectedIds.delete(id);
        saveState();
        renderHistoryTable();
        showToast('Report deleted.', 'success');
      });
    }

    function toggleSelectReport(id, checked) {
      if (checked) reportSelectedIds.add(id);
      else reportSelectedIds.delete(id);
      renderHistoryTable();
    }

    function toggleSelectAllReports(checked) {
      if (checked) appState.reports.forEach(r => reportSelectedIds.add(r.id));
      else reportSelectedIds.clear();
      renderHistoryTable();
    }

    function bulkDeleteReports() {
      const count = reportSelectedIds.size;
      openConfirmModal(`Delete ${count} Reports?`, 'This action cannot be undone.', () => {
        appState.reports = appState.reports.filter(r => !reportSelectedIds.has(r.id));
        reportSelectedIds.clear();
        saveState();
        renderHistoryTable();
        showToast(`${count} reports deleted.`, 'success');
      });
    }

    /* =========================================================================
       9. EXPORT UTILITIES (CSV & JSON)
       ========================================================================= */
    function exportTransactionsCSV() {
      const headers = ['ID', 'Title', 'Amount', 'Type', 'Category', 'Source', 'Channel', 'Date', 'Status', 'Notes'];
      const rows = appState.transactions.map(t =>
        [t.id, t.title, t.amount, t.type, t.category, t.source, t.channel, t.date, t.status, t.notes || '']
          .map(v => `"${String(v).replace(/"/g, '""')}"`).join(',')
      );
      const blob = new Blob([[headers.join(','), ...rows].join('\n')], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'heroes-transactions-export.csv';
      a.click();
      URL.revokeObjectURL(url);
      showToast('Exported Heroes transactions to CSV.', 'success');
    }

    function exportDataJSON() {
      const blob = new Blob([JSON.stringify(appState, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'heroes-backup.json';
      a.click();
      URL.revokeObjectURL(url);
      showToast('Exported Heroes JSON backup.', 'success');
    }

    /* =========================================================================
       10. GLOBAL EVENTS & BOOTSTRAP
       ========================================================================= */
    function renderAll() {
      renderNotifications();
      if (currentView === 'analytics') renderAnalyticsView();
      if (currentView === 'dashboard') renderDashboardView();
      if (currentView === 'transactions') renderTransactionsView();
      if (currentView === 'history') renderHistoryView();
      safeIcons();
    }

    document.addEventListener('DOMContentLoaded', () => {
      applyTheme(appState.theme || 'light');
      analyticsFilter.selectedCards = appState.cards.map(c => c.id);

      // Mobile drawer trigger
      document.getElementById('mobileMenuBtn')?.addEventListener('click', openMobileDrawer);

      // Global Search listeners
      const gsInput = document.getElementById('globalSearchInput');
      gsInput?.addEventListener('input', e => handleGlobalSearch(e.target.value));

      // Keyboard shortcuts (Ctrl+K for search, Escape to close all overlays)
      document.addEventListener('keydown', e => {
        if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
          e.preventDefault();
          gsInput?.focus();
        }
        if (e.key === 'Escape') {
          closeAllDropdowns();
          closeMobileDrawer();
          closeDetailDrawer();
          ['txModal', 'cardModal', 'reportModal', 'settingsModal', 'confirmModal'].forEach(closeModal);
        }
      });

      // Click outside dropdowns
      document.addEventListener('click', e => {
        if (!e.target.closest('.relative')) {
          closeAllDropdowns();
        }
      });

      navigateTo('analytics');
    });
