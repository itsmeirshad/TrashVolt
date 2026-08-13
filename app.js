/**
 * TrashVolt Core Application Controller
 * Manages App State, Storage, Routing, Seeding and Event Handlers
 */

const STATE_KEY = 'trashvolt_state_v1';

// App state container
let appState = {
  households: [],
  logs: [],
  vouchers: [],
  notifications: [],
  currentSession: {
    role: null,      // 'admin' or 'resident'
    houseId: null    // household ID (if role is 'resident')
  },
  activeTab: 'dashboard' // current view
};

/**
 * Seeds realistic history for the past 60 days to populate points & colors
 */
function seedMockData() {
  const households = [
    { id: 'h1', name: 'Apartment 101', type: 'Apartment', points: 0 },
    { id: 'h2', name: 'Villa 42', type: 'Villa', points: 0 },
    { id: 'h3', name: 'Apartment 202', type: 'Apartment', points: 0 },
    { id: 'h4', name: 'Penthouse A', type: 'Penthouse', points: 0 },
    { id: 'h5', name: 'Villa 15', type: 'Villa', points: 0 }
  ];

  const logs = [];
  const today = new Date();

  // Helper to get random category mix based on rating
  const getCategories = (rating) => {
    const base = ['organic', 'plastic'];
    if (rating > 8) base.push('paper', 'metal');
    if (rating > 9) base.push('glass');
    if (rating > 5 && Math.random() > 0.6) base.push('ewaste');
    return base;
  };

  const remarks = {
    10: "Perfect waste segregation. Separated organic and dry plastics flawlessly.",
    9: "Excellent segregation. Small amount of plastic mixed in organics.",
    8: "Good segregation. Organic waste separated successfully.",
    7: "Decent separation. Wet and dry waste split with minor overlap.",
    6: "Satisfactory. Needs better separation of food containers.",
    5: "Average effort. Mixed recyclables found in organic bin.",
    4: "Fair. Recyclable papers mixed with wet waste.",
    3: "Poor separation. Bulk cardboard and wet garbage thrown together.",
    2: "Very poor separation. Heavy plastic and paper contamination in compost bin.",
    1: "Extremely poor effort. Throwing all waste in a single bag.",
    0: "No segregation at all. Refused to separate domestic waste."
  };

  // Generate 60 days of logs for each household
  for (let i = 60; i >= 1; i--) {
    const logDate = new Date();
    logDate.setDate(today.getDate() - i);
    const dateStr = logDate.toISOString().split('T')[0];

    households.forEach(house => {
      // Create different behaviors per household
      let ratingChance;
      if (house.id === 'h1') ratingChance = [6, 7, 8, 9, 10]; // Clean & steady
      else if (house.id === 'h2') ratingChance = [8, 9, 10, 10]; // Eco champion
      else if (house.id === 'h3') ratingChance = [2, 3, 4, 5, 6]; // Struggling/learning
      else if (house.id === 'h4') ratingChance = [7, 8, 9, 9]; // Very good
      else ratingChance = [1, 2, 3, 4, 5]; // Low performer

      // Occasional missed day (simulate sanitation employee skipped or resident not home)
      const isMissed = Math.random() > 0.92; 
      
      if (!isMissed) {
        const rating = ratingChance[Math.floor(Math.random() * ratingChance.length)];
        logs.push({
          id: `log-${house.id}-${i}`,
          date: dateStr,
          houseId: house.id,
          rating: rating,
          categories: getCategories(rating),
          pointsEarned: rating,
          notes: remarks[rating]
        });
      }
    });
  }

  // Calculate accumulated points from seeded logs
  households.forEach(house => {
    const houseScore = logs
      .filter(l => l.houseId === house.id)
      .reduce((sum, current) => sum + current.pointsEarned, 0);
    house.points = houseScore;
  });

  // Seed mock notifications
  const notifications = [
    { id: 'n1', text: 'Eco-Champion award badge unlocked! Average rating is above 8.', date: today.toISOString(), unread: true },
    { id: 'n2', text: 'EB Discount Cycle is active. Redeem points now for discounts.', date: today.toISOString(), unread: true },
    { id: 'n3', text: 'Weekly Sanitation Check Completed. Earned 56 points this week.', date: today.toISOString(), unread: false }
  ];

  appState.households = households;
  appState.logs = logs;
  appState.vouchers = [];
  appState.notifications = notifications;

  saveStateToStorage();
}

/**
 * Loads state from localStorage or seeds initial data
 */
function loadStateFromStorage() {
  const data = localStorage.getItem(STATE_KEY);
  if (data) {
    try {
      appState = JSON.parse(data);
    } catch (e) {
      console.error("Error parsing localStorage state:", e);
      seedMockData();
    }
  } else {
    seedMockData();
  }
}

/**
 * Persists app state to browser localStorage
 */
function saveStateToStorage() {
  localStorage.setItem(STATE_KEY, JSON.stringify(appState));
}

/**
 * Main application router and view mounting manager
 */
function renderAppContent() {
  const contentMount = document.getElementById('app-content');
  const pageTitle = document.getElementById('page-title');
  const role = appState.currentSession.role;
  const houseId = appState.currentSession.houseId;

  // Render navigation links dynamically in sidebar based on user role
  const navList = document.getElementById('nav-menu-list');
  let navItemsHtml = '';

  if (role === 'resident') {
    const activeHouse = appState.households.find(h => h.id === houseId);
    
    // Sidebar items
    navItemsHtml = `
      <li class="${appState.activeTab === 'dashboard' ? 'active' : ''}">
        <a href="#" data-tab="dashboard">${TrashVoltUI.icons.dashboard} Dashboard</a>
      </li>
      <li class="${appState.activeTab === 'calendar' ? 'active' : ''}">
        <a href="#" data-tab="calendar">${TrashVoltUI.icons.calendar} Monthly Calendar</a>
      </li>
      <li class="${appState.activeTab === 'eb-simulator' ? 'active' : ''}">
        <a href="#" data-tab="eb-simulator">${TrashVoltUI.icons.ebBill} EB Bill Discount</a>
      </li>
    `;
    navList.innerHTML = navItemsHtml;

    // Set header profile details
    document.getElementById('user-display-name').innerText = activeHouse?.name || 'Resident';
    document.getElementById('user-display-role').innerText = 'Household (Resident)';
    document.getElementById('user-avatar').innerText = activeHouse ? activeHouse.name.substring(0, 2).toUpperCase() : 'RH';

    // Mount specific tab view
    if (appState.activeTab === 'dashboard') {
      pageTitle.innerText = "Dashboard Overview";
      TrashVoltUI.renderResidentDashboard(contentMount, activeHouse, appState, switchTab);
    } else if (appState.activeTab === 'calendar') {
      pageTitle.innerText = "Garbage Collection Calendar";
      contentMount.innerHTML = `<div class="card" id="large-calendar-mount"></div>`;
      const calMount = document.getElementById('large-calendar-mount');
      const today = new Date();
      TrashVoltUI.renderCalendarWidget(calMount, activeHouse.id, today.getFullYear(), today.getMonth(), appState);
    } else if (appState.activeTab === 'eb-simulator') {
      pageTitle.innerText = "EB Electricity Bill Rewards";
      TrashVoltUI.renderEBSimulator(contentMount, activeHouse, appState, handleVoucherAction);
    }

  } else if (role === 'admin') {
    navItemsHtml = `
      <li class="${appState.activeTab === 'dashboard' ? 'active' : ''}">
        <a href="#" data-tab="dashboard">${TrashVoltUI.icons.dashboard} Collector Console</a>
      </li>
    `;
    navList.innerHTML = navItemsHtml;

    document.getElementById('user-display-name').innerText = 'Sanitation Depot';
    document.getElementById('user-display-role').innerText = 'Sanitation Officer';
    document.getElementById('user-avatar').innerText = 'SO';

    if (appState.activeTab === 'dashboard') {
      pageTitle.innerText = "Collector Admin Dashboard";
      TrashVoltUI.renderAdminDashboard(contentMount, appState, handleAdminAction);
    }
  }

  // Hook sidebar navigation links click
  navList.querySelectorAll('a').forEach(link => {
    link.onclick = (e) => {
      e.preventDefault();
      switchTab(link.dataset.tab);
    };
  });

  // Update notification elements
  renderNotifications();
}

/**
 * Switches current navigation page
 */
function switchTab(tabId) {
  appState.activeTab = tabId;
  renderAppContent();
}

/**
 * Handles toggling user profiles or switching roles dynamically
 */
function handleRoleLogin(role, houseId = null) {
  appState.currentSession.role = role;
  appState.currentSession.houseId = houseId;
  appState.activeTab = 'dashboard'; // Reset to home dashboard

  // Toggle container CSS states
  const appContainer = document.getElementById('app-container');
  const mainLayout = document.getElementById('main-layout');
  const loginOverlay = document.getElementById('login-overlay');

  if (role) {
    appContainer.classList.remove('login-state');
    loginOverlay.classList.add('hidden');
    mainLayout.classList.remove('hidden');
    
    // Sync the top dropdown selector index
    const selectDropdown = document.getElementById('role-select-dropdown');
    selectDropdown.value = role;
  } else {
    // Logging out
    appContainer.classList.add('login-state');
    loginOverlay.classList.remove('hidden');
    mainLayout.classList.add('hidden');
    
    // Render fresh login card
    TrashVoltUI.renderLoginOverlay(loginOverlay, appState, handleRoleLogin);
  }

  saveStateToStorage();
  renderAppContent();
}

/**
 * Dispatches active voucher actions (Redeem / Refund / Complete payment)
 */
function handleVoucherAction(action, data = null) {
  const houseId = appState.currentSession.houseId;
  const house = appState.households.find(h => h.id === houseId);
  if (!house) return;

  if (action === 300 || action === 500) {
    // Redeem Points
    const cost = action;
    const discount = data; // 10 or 20

    if (house.points < cost) {
      alert("Insufficient points balance!");
      return;
    }

    // Deduct points
    house.points -= cost;
    
    // Generate code
    const randCode = Math.random().toString(36).substring(2, 6).toUpperCase();
    const code = `TV-${discount}OFF-${randCode}`;

    // Add voucher to registry
    appState.vouchers.push({
      code,
      discount,
      pointsSpent: cost,
      houseId: house.id,
      used: false,
      redeemedAt: new Date().toISOString()
    });

    // Create a notification
    appState.notifications.unshift({
      id: `notif-${Date.now()}`,
      text: `Successfully redeemed ${cost} points for a ${discount}% EB discount voucher code: ${code}!`,
      date: new Date().toISOString(),
      unread: true
    });

    alert(`Successfully generated Voucher: ${code}! Points balance updated.`);
  } else if (action === 'cancel') {
    // Refund active voucher
    const activeVoucherIndex = appState.vouchers.findIndex(v => v.houseId === house.id && !v.used);
    if (activeVoucherIndex !== -1) {
      const voucher = appState.vouchers[activeVoucherIndex];
      house.points += voucher.pointsSpent;
      
      // Remove voucher
      appState.vouchers.splice(activeVoucherIndex, 1);

      appState.notifications.unshift({
        id: `notif-${Date.now()}`,
        text: `Voucher cancelled. Refunded +${voucher.pointsSpent} points to your account.`,
        date: new Date().toISOString(),
        unread: true
      });
    }
  } else if (action === 'pay') {
    // Pay and consume voucher
    const activeVoucher = appState.vouchers.find(v => v.houseId === house.id && !v.used);
    if (activeVoucher) {
      activeVoucher.used = true;
      activeVoucher.paidAt = new Date().toISOString();
    }
  }

  saveStateToStorage();
  renderAppContent();
}

/**
 * Handle Admin features (Save daily waste ratings / Add households)
 */
function handleAdminAction(action, data = null) {
  if (action === 'add-household-dialog') {
    TrashVoltUI.showAddHouseholdDialog(appState, (newHouseData) => {
      const newHouse = {
        id: `h-${Date.now()}`,
        name: newHouseData.name,
        type: newHouseData.type,
        points: newHouseData.points
      };

      appState.households.push(newHouse);
      
      // Add first seeded log if dynamic seed points was provided
      if (newHouseData.points > 0) {
        appState.logs.push({
          id: `log-${newHouse.id}-seed`,
          date: new Date().toISOString().split('T')[0],
          houseId: newHouse.id,
          rating: 10,
          categories: ['organic', 'plastic', 'paper'],
          pointsEarned: newHouseData.points,
          notes: "Initial registration bonus points."
        });
      }

      appState.notifications.unshift({
        id: `notif-${Date.now()}`,
        text: `New household registered: ${newHouse.name} (${newHouse.type})`,
        date: new Date().toISOString(),
        unread: true
      });

      saveStateToStorage();
      renderAppContent();
      alert(`Household "${newHouse.name}" registered successfully.`);
    });
  } else if (action === 'submit-log') {
    // Add new collection log from collector input
    const log = {
      id: `log-${Date.now()}`,
      date: data.date,
      houseId: data.houseId,
      rating: data.rating,
      categories: data.categories,
      pointsEarned: data.pointsEarned,
      notes: data.notes
    };

    // Push log
    appState.logs.push(log);

    // Add points to household
    const house = appState.households.find(h => h.id === data.houseId);
    if (house) {
      house.points += data.pointsEarned;
    }

    // Add notification for household resident
    appState.notifications.unshift({
      id: `notif-${Date.now()}`,
      text: `Collection points rewarded! Score: ${data.rating}/10 (+${data.pointsEarned} Points) on ${data.date}.`,
      date: new Date().toISOString(),
      unread: true
    });

    saveStateToStorage();
    
    // Repaint admin view
    renderAppContent();

    // Alert successful submit
    alert(`Successfully saved collection record! Rewarded +${data.pointsEarned} points to ${house?.name || 'household'}.`);
  }
}

/**
 * Handle popup notifications rendering and notification bell counter
 */
function renderNotifications() {
  const bell = document.getElementById('notification-bell');
  const badge = document.getElementById('notif-badge');
  const container = document.getElementById('notif-list-container');
  
  const unreadNotifs = appState.notifications.filter(n => n.unread);
  const count = unreadNotifs.length;

  if (count > 0) {
    badge.innerText = count;
    badge.classList.remove('hidden');
  } else {
    badge.classList.add('hidden');
  }

  if (appState.notifications.length === 0) {
    container.innerHTML = `<div class="empty-state" style="padding: 16px 0; text-align: center; color: var(--text-muted); font-size:12px;">No new notifications</div>`;
  } else {
    container.innerHTML = appState.notifications.map(n => {
      const timeStr = new Date(n.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      return `
        <div class="notif-item ${n.unread ? 'unread' : ''}">
          <div>${n.text}</div>
          <span class="notif-time">${timeStr}</span>
        </div>
      `;
    }).join('');
  }
}

/**
 * Bind core shell global click handlers and actions
 */
function initGlobalEventListeners() {
  // Modal Close Button
  document.getElementById('modal-close-btn').onclick = () => {
    document.getElementById('modal-container').classList.add('hidden');
  };

  // Click outside modal card to close
  document.getElementById('modal-container').onclick = (e) => {
    if (e.target === document.getElementById('modal-container')) {
      document.getElementById('modal-container').classList.add('hidden');
    }
  };

  // Logout Button click
  document.getElementById('logout-btn').onclick = () => {
    if (confirm("Are you sure you want to sign out from TrashVolt?")) {
      handleRoleLogin(null);
    }
  };

  // Notification Bell popup toggle
  const notifDropdown = document.getElementById('notification-dropdown');
  document.getElementById('notification-bell').onclick = (e) => {
    e.stopPropagation();
    notifDropdown.classList.toggle('hidden');
    
    // Mark all notifications as read when opening dropdown
    if (!notifDropdown.classList.contains('hidden')) {
      appState.notifications.forEach(n => n.unread = false);
      saveStateToStorage();
      renderNotifications();
    }
  };

  // Close notification popover when clicking anywhere else on page
  document.addEventListener('click', () => {
    notifDropdown.classList.add('hidden');
  });

  // Role Swapper dropdown (top header switcher)
  const roleSelectDropdown = document.getElementById('role-select-dropdown');
  roleSelectDropdown.onchange = (e) => {
    const nextRole = e.target.value;
    if (nextRole === 'admin') {
      handleRoleLogin('admin');
    } else {
      // Find first household and log in
      handleRoleLogin('resident', appState.households[0].id);
    }
  };

  // Clear all notifications
  document.getElementById('clear-notif-btn').onclick = (e) => {
    e.stopPropagation();
    appState.notifications = [];
    saveStateToStorage();
    renderNotifications();
  };
}

// App bootstrapping
window.addEventListener('DOMContentLoaded', () => {
  loadStateFromStorage();
  initGlobalEventListeners();
  
  // Start app in login screen
  handleRoleLogin(null);
});
