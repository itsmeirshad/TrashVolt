/**
 * TrashVolt UI Components
 * Handles the generation of HTML structures and interactive DOM layouts
 */

const TrashVoltUI = {
  // SVG Icons library to render high quality graphics
  icons: {
    dashboard: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="9"></rect><rect x="14" y="3" width="7" height="5"></rect><rect x="14" y="12" width="7" height="9"></rect><rect x="3" y="16" width="7" height="5"></rect></svg>`,
    calendar: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>`,
    ebBill: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"></rect><line x1="12" y1="4" x2="12" y2="20"></line><line x1="2" y1="10" x2="22" y2="10"></line></svg>`,
    users: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>`,
    logger: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg>`,
    plus: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>`,
    search: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>`,
    
    // Waste type check icons
    organic: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="waste-check-icon"><path d="M12 2C6.48 2 2 6.48 2 12c0 4.42 3.58 8 8 8v-4c-2.21 0-4-1.79-4-4 0-3.31 2.69-6 6-6s6 2.69 6 6c0 1.66-1.01 3.08-2.45 3.68L17 18.23C19.39 16.9 21 14.34 21 11.5c0-4.97-4.03-9.5-9-9.5z"/></svg>`,
    plastic: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="waste-check-icon"><path d="M12 2a5 5 0 0 0-5 5v1h10V7a5 5 0 0 0-5-5zM6 10l1.5 10c.2 1.1 1.1 2 2.2 2h4.6c1.1 0 2-.9 2.2-2L18 10H6z"/></svg>`,
    paper: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="waste-check-icon"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6zM13 3.5L18.5 9H13V3.5z"/></svg>`,
    metal: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="waste-check-icon"><rect x="5" y="2" width="14" height="20" rx="2"/><circle cx="12" cy="7" r="2"/><line x1="8" y1="13" x2="16" y2="13"/><line x1="8" y1="17" x2="16" y2="17"/></svg>`,
    glass: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="waste-check-icon"><path d="M5 2h14v3l-5 6v7h3v4H7v-4h3v-7L5 5V2z"/></svg>`,
    ewaste: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="waste-check-icon"><rect x="2" y="2" width="20" height="14" rx="2"/><line x1="6" y1="22" x2="18" y2="22"/><line x1="12" y1="16" x2="12" y2="22"/></svg>`
  },

  /**
   * Renders the dynamic role selection login interface
   */
  renderLoginOverlay(container, state, onLogin) {
    let mode = 'resident'; // Default mode
    let selectedHouseId = state.households[0]?.id || '';

    const updateView = () => {
      container.innerHTML = `
        <div class="login-card">
          <div class="login-logo">
            <svg class="logo-icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M19 4H15.5L14.5 3H9.5L8.5 4H5V6H19V4Z" fill="#10b981"/>
              <path d="M6 8V19C6 20.1 6.9 21 8 21H16C17.1 21 18 20.1 18 19V8H6ZM10 18H8V11H10V18ZM13 18H11V11H13V18ZM16 18H14V11H16V18Z" fill="#10b981"/>
              <path d="M12 2L15 7H9L12 2Z" fill="#06b6d4"/>
              <path d="M10 12.5L14 9.5V13.5L10 16.5V12.5Z" fill="#fff"/>
            </svg>
            <span class="logo-text">Trash<span class="accent-text">Volt</span></span>
          </div>

          <div class="login-header">
            <h2>Welcome to TrashVolt</h2>
            <p>Select your profile role to access the green rewards panel</p>
          </div>

          <div class="login-modes">
            <button class="mode-btn ${mode === 'resident' ? 'active' : ''}" id="login-mode-resident">
              <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
                <polyline points="9 22 9 12 15 12 15 22"></polyline>
              </svg>
              <span class="mode-title">Resident</span>
            </button>
            <button class="mode-btn ${mode === 'admin' ? 'active' : ''}" id="login-mode-admin">
              <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
                <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
              </svg>
              <span class="mode-title">Collector / Admin</span>
            </button>
          </div>

          <div id="login-form-container">
            ${mode === 'resident' ? `
              <div class="form-group">
                <label class="form-label" for="login-house-select">Select Household</label>
                <select id="login-house-select" class="select-input input-field">
                  ${state.households.map(h => `<option value="${h.id}" ${h.id === selectedHouseId ? 'selected' : ''}>${h.name} (${h.points} pts)</option>`).join('')}
                </select>
              </div>
            ` : `
              <div class="form-group">
                <label class="form-label" for="login-admin-pass">Employee Access Code</label>
                <input type="password" id="login-admin-pass" class="input-field" placeholder="Enter admin password (default: 1234)" value="1234">
              </div>
            `}
            <button class="btn btn-primary" style="width: 100%; margin-top: 10px;" id="login-submit-btn">
              Sign In to TrashVolt
            </button>
          </div>

          <div class="quick-profiles">
            <div class="profiles-title">Quick Demo Login</div>
            <div class="profiles-list">
              <button class="profile-select-btn" data-role="resident" data-id="h1">
                <span>Apartment 101 <span class="text-muted">(Standard resident)</span></span>
                <span class="badge-pill">${state.households.find(h => h.id === 'h1')?.points || 0} pts</span>
              </button>
              <button class="profile-select-btn" data-role="resident" data-id="h2">
                <span>Villa 42 <span class="text-muted">(High score resident)</span></span>
                <span class="badge-pill">${state.households.find(h => h.id === 'h2')?.points || 0} pts</span>
              </button>
              <button class="profile-select-btn" data-role="admin">
                <span>Sanitation Employee <span class="text-muted">(Admin controls)</span></span>
                <span class="badge-pill">Collector</span>
              </button>
            </div>
          </div>
        </div>
      `;

      // Event listeners
      container.querySelector('#login-mode-resident').onclick = () => {
        mode = 'resident';
        updateView();
      };
      container.querySelector('#login-mode-admin').onclick = () => {
        mode = 'admin';
        updateView();
      };
      if (mode === 'resident') {
        container.querySelector('#login-house-select').onchange = (e) => {
          selectedHouseId = e.target.value;
        };
      }
      container.querySelector('#login-submit-btn').onclick = () => {
        if (mode === 'resident') {
          onLogin('resident', selectedHouseId);
        } else {
          const pass = container.querySelector('#login-admin-pass').value;
          if (pass === '1234' || pass.trim() !== '') {
            onLogin('admin');
          } else {
            alert('Invalid Access Code! Use default "1234"');
          }
        }
      };

      // Quick log links
      container.querySelectorAll('.profile-select-btn').forEach(btn => {
        btn.onclick = () => {
          const role = btn.dataset.role;
          const id = btn.dataset.id;
          onLogin(role, id);
        };
      });
    };

    updateView();
  },

  /**
   * Renders the resident dashboard overview (Scores, milestones progress, activity timeline feed)
   */
  renderResidentDashboard(container, activeHouse, state, onNavigate) {
    // Math logic for points
    const points = activeHouse.points;
    const maxMilestone = 500;
    const progressPercent = Math.min(100, (points / maxMilestone) * 100);
    const strokeDash = 2 * Math.PI * 70; // r=70 stroke circumference
    const strokeOffset = strokeDash - (Math.min(points, maxMilestone) / maxMilestone) * strokeDash;

    // Filter house history
    const houseLogs = state.logs
      .filter(l => l.houseId === activeHouse.id)
      .sort((a, b) => new Date(b.date) - new Date(a.date));

    const totalVisits = houseLogs.length;
    const perfectScores = houseLogs.filter(l => l.rating === 10).length;
    const averageScore = totalVisits > 0 
      ? (houseLogs.reduce((acc, curr) => acc + curr.rating, 0) / totalVisits).toFixed(1) 
      : 0;

    // Get active discount eligibility
    let discountMsg = "Keep recycling! Reach 300 points for a 10% Electricity Board discount.";
    let discountBadge = "";
    if (points >= 500) {
      discountMsg = "Awesome! You are eligible for a <strong>20% discount</strong> on your EB electricity bill.";
      discountBadge = `<span class="applied-discount-badge">20% EB Discount Eligible</span>`;
    } else if (points >= 300) {
      discountMsg = "Nice! You are eligible for a <strong>10% discount</strong> on your EB electricity bill. Reach 500 points for 20%.";
      discountBadge = `<span class="applied-discount-badge">10% EB Discount Eligible</span>`;
    }

    container.innerHTML = `
      <div class="stats-row">
        <!-- Score Radial Card -->
        <div class="stat-card">
          <div class="progress-radial-wrapper" style="width: 80px; height: 80px; margin-bottom: 0;">
            <svg class="progress-radial-svg" viewBox="0 0 160 160">
              <circle class="progress-radial-bg" cx="80" cy="80" r="70"></circle>
              <circle class="progress-radial-bar" cx="80" cy="80" r="70" 
                stroke-dasharray="${strokeDash}" 
                stroke-dashoffset="${strokeOffset}">
              </circle>
            </svg>
            <div class="radial-center-text">
              <div class="radial-score-val" style="font-size: 18px;">${points}</div>
              <div class="radial-score-lbl" style="font-size: 8px;">Points</div>
            </div>
          </div>
          <div class="stat-info">
            <span class="stat-value">${points} Pts</span>
            <span class="stat-label">Accumulated Balance</span>
          </div>
        </div>

        <div class="stat-card">
          <div class="stat-icon green">
            <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
              <polyline points="22 4 12 14.01 9 11.01"></polyline>
            </svg>
          </div>
          <div class="stat-info">
            <span class="stat-value">${totalVisits}</span>
            <span class="stat-label">Total Garbage Collections</span>
          </div>
        </div>

        <div class="stat-card">
          <div class="stat-icon cyan">
            <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2">
              <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
            </svg>
          </div>
          <div class="stat-info">
            <span class="stat-value">${averageScore}/10</span>
            <span class="stat-label">Average Segregation Rating</span>
          </div>
        </div>

        <div class="stat-card">
          <div class="stat-icon gold">
            <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="12" cy="8" r="7"></circle>
              <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"></polyline>
            </svg>
          </div>
          <div class="stat-info">
            <span class="stat-value">${perfectScores}</span>
            <span class="stat-label">Perfect 10/10 Ratings</span>
          </div>
        </div>
      </div>

      <div class="dashboard-grid">
        <!-- Left Side: Interactive Progress & Main Widgets -->
        <div style="display: flex; flex-direction: column; gap: 30px;">
          
          <!-- Discount Milestones Card -->
          <div class="card">
            <h3 class="card-title">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2">
                <line x1="12" y1="1" x2="12" y2="23"></line>
                <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path>
              </svg>
              EB Bill Discount Progress
            </h3>
            
            <p style="font-size: 14px; margin-bottom: 12px;">${discountMsg}</p>
            ${discountBadge}

            <div class="milestone-bar-wrapper">
              <div class="milestone-progress-bar" style="width: ${progressPercent}%;"></div>
              
              <!-- 300 points marker -->
              <div class="milestone-marker ${points >= 300 ? 'passed' : ''}" style="left: 60%;" title="300 Points Milestone">
                <div class="milestone-tooltip" style="left: 50%;">300 Pts: 10% Off EB Bill</div>
              </div>

              <!-- 500 points marker -->
              <div class="milestone-marker ${points >= 500 ? 'passed' : ''}" style="left: 100%;" title="500 Points Milestone">
                <div class="milestone-tooltip" style="left: 50%;">500 Pts: 20% Off EB Bill</div>
              </div>
            </div>

            <div class="milestone-legends">
              <span>0 Points</span>
              <span style="margin-left: 12%;">300 Pts (10% Discount)</span>
              <span>500 Pts (20% Discount)</span>
            </div>

            <div style="margin-top: 20px; display: flex; gap: 12px;">
              <button class="btn btn-primary btn-sm" id="dashboard-to-eb-btn">
                Simulate EB Bill Payment
              </button>
              <button class="btn btn-secondary btn-sm" id="dashboard-view-calendar-btn">
                View Garbage Collection Calendar
              </button>
            </div>
          </div>

          <!-- Calendar Widget Preview -->
          <div class="card">
            <h3 class="card-title">
              ${this.icons.calendar}
              Garbage Collection Calendar
            </h3>
            <div id="calendar-widget-mount"></div>
            <div class="calendar-legend">
              <div class="legend-item"><div class="legend-color perfect"></div><span>Perfect (10/10)</span></div>
              <div class="legend-item"><div class="legend-color good"></div><span>Good (7-9/10)</span></div>
              <div class="legend-item"><div class="legend-color fair"></div><span>Fair (4-6/10)</span></div>
              <div class="legend-item"><div class="legend-color poor"></div><span>Poor (1-3/10)</span></div>
              <div class="legend-item"><div class="legend-color missed"></div><span>Missed Visit</span></div>
            </div>
          </div>

        </div>

        <!-- Right Side: Recent Activity Timeline -->
        <div>
          <div class="card activity-feed-card" style="height: 100%;">
            <h3 class="card-title">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2">
                <line x1="8" y1="6" x2="21" y2="6"></line>
                <line x1="8" y1="12" x2="21" y2="12"></line>
                <line x1="8" y1="18" x2="21" y2="18"></line>
                <line x1="3" y1="6" x2="3.01" y2="6"></line>
                <line x1="3" y1="12" x2="3.01" y2="12"></line>
                <line x1="3" y1="18" x2="3.01" y2="18"></line>
              </svg>
              Activity Feed
            </h3>
            
            <div class="feed-container">
              ${houseLogs.length === 0 ? `
                <div style="text-align: center; color: var(--text-muted); padding: 40px 0;">
                  No collections logged yet. Check back after your next visit!
                </div>
              ` : houseLogs.slice(0, 8).map(log => {
                let badgeClass = 'fair';
                if (log.rating === 10) badgeClass = 'perfect';
                else if (log.rating >= 7) badgeClass = 'good';
                else if (log.rating <= 3) badgeClass = 'poor';

                const formattedDate = new Date(log.date).toLocaleDateString('en-US', {
                  month: 'short',
                  day: 'numeric',
                  year: 'numeric'
                });

                return `
                  <div class="feed-item" style="cursor: pointer;" onclick="TrashVoltUI.showLogDetailModal(${JSON.stringify(log).replace(/"/g, '&quot;')})">
                    <div class="feed-badge ${badgeClass}">${log.rating}</div>
                    <div class="feed-details">
                      <div class="feed-header-line">
                        <span class="feed-title">Collection Score: ${log.rating}/10</span>
                        <span class="feed-date">${formattedDate}</span>
                      </div>
                      <p class="feed-desc">${log.notes || 'Garbage collected and segregated.'}</p>
                      <div class="feed-tags">
                        ${log.categories.map(cat => `<span class="tag selected-tag">${cat.toUpperCase()}</span>`).join('')}
                        <span class="tag" style="background: rgba(16,185,129,0.15); color: var(--primary); font-weight:600; border-color: rgba(16,185,129,0.3)">+${log.pointsEarned} Pts</span>
                      </div>
                    </div>
                  </div>
                `;
              }).join('')}
            </div>
          </div>
        </div>
      </div>
    `;

    // Bind sub navigation buttons
    container.querySelector('#dashboard-to-eb-btn').onclick = () => onNavigate('eb-simulator');
    container.querySelector('#dashboard-view-calendar-btn').onclick = () => onNavigate('calendar');

    // Mount mini calendar (active month)
    const today = new Date();
    const calendarMount = container.querySelector('#calendar-widget-mount');
    this.renderCalendarWidget(calendarMount, activeHouse.id, today.getFullYear(), today.getMonth(), state);
  },

  /**
   * Helper to render the interactive monthly calendar layout
   */
  renderCalendarWidget(container, houseId, year, month, state) {
    const months = [
      "January", "February", "March", "April", "May", "June",
      "July", "August", "September", "October", "November", "December"
    ];

    // Compute calendar dates
    const firstDayIndex = new Date(year, month, 1).getDay();
    const totalDays = new Date(year, month + 1, 0).getDate();
    
    // Get calendar logs
    const houseLogs = state.logs.filter(l => {
      const d = new Date(l.date);
      return l.houseId === houseId && d.getFullYear() === year && d.getMonth() === month;
    });

    // Create lookup dictionary by day number
    const logLookup = {};
    houseLogs.forEach(l => {
      const d = new Date(l.date);
      logLookup[d.getDate()] = l;
    });

    let html = `
      <div class="calendar-header" style="margin-bottom: 12px;">
        <h4 style="font-family: var(--font-title); font-size: 16px;">${months[month]} ${year}</h4>
        <div class="calendar-controls">
          <button class="btn-arrow" id="cal-prev-btn">&lt;</button>
          <button class="btn-arrow" id="cal-next-btn">&gt;</button>
        </div>
      </div>
      <div class="calendar-grid">
        <div class="calendar-day-label">Su</div>
        <div class="calendar-day-label">Mo</div>
        <div class="calendar-day-label">Tu</div>
        <div class="calendar-day-label">We</div>
        <div class="calendar-day-label">Th</div>
        <div class="calendar-day-label">Fr</div>
        <div class="calendar-day-label">Sa</div>
    `;

    // Empty spaces for start day offset
    for (let i = 0; i < firstDayIndex; i++) {
      html += `<div class="calendar-day score-none" style="opacity: 0.15; cursor: default;"><span class="day-number"></span></div>`;
    }

    // Days grid
    const today = new Date();
    for (let day = 1; day <= totalDays; day++) {
      const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
      const log = logLookup[day];
      const isToday = today.getFullYear() === year && today.getMonth() === month && today.getDate() === day;
      
      let dayClass = 'score-none';
      let scoreText = '';
      
      if (log) {
        if (log.rating === 10) dayClass = 'score-perfect';
        else if (log.rating >= 7) dayClass = 'score-good';
        else if (log.rating >= 4) dayClass = 'score-fair';
        else if (log.rating > 0) dayClass = 'score-poor';
        else dayClass = 'score-missed';
        
        scoreText = log.rating + ' pts';
      } else {
        // If date is in the past, mark it as missed
        const targetDate = new Date(year, month, day);
        if (targetDate < today) {
          dayClass = 'score-missed';
          scoreText = 'Missed';
        }
      }

      html += `
        <div class="calendar-day current-month ${dayClass} ${isToday ? 'today' : ''}" 
             data-day="${day}" 
             data-date="${dateStr}"
             ${log ? `data-log='${JSON.stringify(log).replace(/'/g, '&apos;')}'` : ''}>
          <span class="day-number">${day}</span>
          <span class="day-score">${scoreText}</span>
        </div>
      `;
    }

    html += `</div>`;
    container.innerHTML = html;

    // Bind Calendar Switching logic
    container.querySelector('#cal-prev-btn').onclick = () => {
      let prevMonth = month - 1;
      let prevYear = year;
      if (prevMonth < 0) {
        prevMonth = 11;
        prevYear -= 1;
      }
      this.renderCalendarWidget(container, houseId, prevYear, prevMonth, state);
    };

    container.querySelector('#cal-next-btn').onclick = () => {
      let nextMonth = month + 1;
      let nextYear = year;
      if (nextMonth > 11) {
        nextMonth = 0;
        nextYear += 1;
      }
      this.renderCalendarWidget(container, houseId, nextYear, nextMonth, state);
    };

    // Bind clicking calendar cells
    container.querySelectorAll('.calendar-day.current-month').forEach(cell => {
      cell.onclick = () => {
        const logData = cell.getAttribute('data-log');
        if (logData) {
          const log = JSON.parse(logData);
          this.showLogDetailModal(log);
        } else {
          const date = cell.getAttribute('data-date');
          alert(`No garbage collection detail available for ${new Date(date).toDateString()}.`);
        }
      };
    });
  },

  /**
   * Shows details of a daily collection in the modal
   */
  showLogDetailModal(log) {
    const modal = document.getElementById('modal-container');
    const modalTitle = document.getElementById('modal-title');
    const modalBody = document.getElementById('modal-body-content');
    
    modalTitle.innerHTML = `Daily Collection Details`;
    
    const formattedDate = new Date(log.date).toLocaleDateString('en-US', {
      weekday: 'long',
      month: 'long',
      day: 'numeric',
      year: 'numeric'
    });

    let scoreEmoji = '🌱';
    let ratingText = 'Fair Segregation';
    if (log.rating === 10) {
      scoreEmoji = '🏆';
      ratingText = 'Perfect Segregation!';
    } else if (log.rating >= 7) {
      scoreEmoji = '✨';
      ratingText = 'Good Segregation';
    } else if (log.rating <= 3) {
      scoreEmoji = '⚠️';
      ratingText = 'Poor/No Segregation';
    }

    modalBody.innerHTML = `
      <div style="text-align: center; margin-bottom: 20px;">
        <div style="font-size: 40px; margin-bottom: 8px;">${scoreEmoji}</div>
        <div style="font-size: 20px; font-weight: 700; color: var(--primary);">${log.rating} / 10 Points</div>
        <div style="font-size: 13px; font-weight: 500; color: var(--text-muted); margin-top: 4px;">${ratingText}</div>
      </div>

      <div style="display: flex; flex-direction: column; gap: 16px; font-size: 14px;">
        <div>
          <span style="display: block; font-size: 11px; color: var(--text-muted); text-transform: uppercase;">Date</span>
          <span style="font-weight: 500;">${formattedDate}</span>
        </div>
        <div>
          <span style="display: block; font-size: 11px; color: var(--text-muted); text-transform: uppercase;">Waste Categories Collected</span>
          <div style="display: flex; flex-wrap: wrap; gap: 8px; margin-top: 6px;">
            ${log.categories.map(c => `<span class="tag selected-tag" style="padding: 4px 10px; font-size: 11px;">${c.toUpperCase()}</span>`).join('')}
          </div>
        </div>
        <div>
          <span style="display: block; font-size: 11px; color: var(--text-muted); text-transform: uppercase;">Collector Remarks</span>
          <p style="background: rgba(255,255,255,0.02); padding: 12px; border-radius: var(--radius-sm); border: 1px solid rgba(255,255,255,0.04); margin-top: 4px; font-style: italic;">
            "${log.notes || 'No remarks provided.'}"
          </p>
        </div>
        <div>
          <span style="display: block; font-size: 11px; color: var(--text-muted); text-transform: uppercase;">Points Rewarded</span>
          <span style="font-weight: 600; color: var(--accent);">+${log.pointsEarned} TrashVolt Reward Points</span>
        </div>
      </div>
      
      <div style="margin-top: 24px; display: flex; justify-content: flex-end;">
        <button class="btn btn-secondary btn-sm" onclick="document.getElementById('modal-container').classList.add('hidden')">Close</button>
      </div>
    `;

    modal.classList.remove('hidden');
  },

  /**
   * Renders the Electricity Board bill simulator and reward point converter
   */
  renderEBSimulator(container, activeHouse, state, onRedeem) {
    const points = activeHouse.points;
    const baseBill = 1250; // Constant simulated base bill in INR (₹)
    
    // Check active voucher
    const activeVoucher = state.vouchers.find(v => v.houseId === activeHouse.id && !v.used);
    let discountPercent = 0;
    let discountCode = '';
    
    if (activeVoucher) {
      discountPercent = activeVoucher.discount;
      discountCode = activeVoucher.code;
    }

    const discountAmount = (baseBill * (discountPercent / 100));
    const totalBill = baseBill - discountAmount;

    container.innerHTML = `
      <div class="eb-simulator-wrapper">
        <!-- Left Side: Point Conversion Controls -->
        <div class="card" style="display: flex; flex-direction: column; gap: 20px;">
          <h3 class="card-title">
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2">
              <rect x="2" y="4" width="20" height="16" rx="2"></rect>
              <line x1="12" y1="4" x2="12" y2="20"></line>
              <line x1="2" y1="10" x2="22" y2="10"></line>
            </svg>
            Convert Points to EB Discounts
          </h3>

          <div style="background: rgba(255, 255, 255, 0.02); padding: 16px; border-radius: var(--radius-md); text-align: center; border: 1px solid rgba(255,255,255,0.03);">
            <div style="font-size: 13px; color: var(--text-muted); text-transform: uppercase;">Available Points Balance</div>
            <div style="font-size: 32px; font-weight: 800; color: var(--primary); margin: 6px 0;">${points} Pts</div>
          </div>

          <div style="display: flex; flex-direction: column; gap: 14px;">
            <p style="font-size: 13px; color: var(--text-muted);">
              You can exchange your TrashVolt reward points for instant electricity bill vouchers. Vouchers will be applied directly to the simulated invoice.
            </p>

            <!-- Tier 1: 300 pts -> 10% off -->
            <div style="display: flex; justify-content: space-between; align-items: center; padding: 12px; background: rgba(255,255,255,0.03); border-radius: var(--radius-sm); border: 1px solid ${points >= 300 ? 'rgba(6, 182, 212, 0.2)' : 'rgba(255,255,255,0.03)'}">
              <div>
                <h4 style="font-size: 14px; font-weight: 600;">10% EB Discount Voucher</h4>
                <p style="font-size: 11px; color: var(--text-muted);">Cost: 300 Points</p>
              </div>
              <button class="btn btn-accent btn-sm" id="redeem-300-btn" ${points < 300 || activeVoucher ? 'disabled' : ''}>
                ${activeVoucher ? 'Voucher Active' : 'Redeem Code'}
              </button>
            </div>

            <!-- Tier 2: 500 pts -> 20% off -->
            <div style="display: flex; justify-content: space-between; align-items: center; padding: 12px; background: rgba(255,255,255,0.03); border-radius: var(--radius-sm); border: 1px solid ${points >= 500 ? 'rgba(16, 185, 129, 0.2)' : 'rgba(255,255,255,0.03)'}">
              <div>
                <h4 style="font-size: 14px; font-weight: 600; color: var(--primary);">20% EB Discount Voucher</h4>
                <p style="font-size: 11px; color: var(--text-muted);">Cost: 500 Points</p>
              </div>
              <button class="btn btn-primary btn-sm" id="redeem-500-btn" ${points < 500 || activeVoucher ? 'disabled' : ''}>
                ${activeVoucher ? 'Voucher Active' : 'Redeem Code'}
              </button>
            </div>
          </div>

          ${activeVoucher ? `
            <div class="voucher-mockup">
              <div class="voucher-title">${discountPercent}% EB Bill Discount</div>
              <div style="font-size: 11px; opacity: 0.8;">YOUR DOCKABLE VOUCHER</div>
              <div class="voucher-code">${discountCode}</div>
              <div style="font-size: 11px; opacity: 0.8;">Applied automatically to the invoice on the right.</div>
              <button class="btn btn-secondary btn-sm" style="margin-top: 12px; width: 100%; border-color: rgba(255,255,255,0.2);" id="cancel-voucher-btn">
                Cancel Voucher & Refund Points
              </button>
            </div>
          ` : ''}

          <div style="font-size: 11px; color: var(--text-muted); font-style: italic;">
            Note: Only one active discount voucher can be generated at a time. The points will be deducted immediately, and can be refunded by cancelling before payment is processed.
          </div>
        </div>

        <!-- Right Side: Digital EB Bill Invoice -->
        <div class="bill-invoice-card">
          <div class="invoice-header">
            <div class="invoice-logo">
              <span>STATE E.B.</span>
              <span class="invoice-logo-sub">Electricity Board</span>
            </div>
            <div class="invoice-meta">
              <span class="invoice-title">Electricity Bill</span>
              <div class="invoice-num">Bill ID: EB-2026-0814</div>
            </div>
          </div>

          <div class="invoice-details">
            <div class="detail-group">
              <span class="detail-label">Consumer Number</span>
              <span class="detail-value">948573210</span>
            </div>
            <div class="detail-group">
              <span class="detail-label">Consumer Name</span>
              <span class="detail-value">${activeHouse.name}</span>
            </div>
            <div class="detail-group">
              <span class="detail-label">Billing Cycle</span>
              <span class="detail-value">July - August 2026</span>
            </div>
            <div class="detail-group">
              <span class="detail-label">Due Date</span>
              <span class="detail-value">August 28, 2026</span>
            </div>
          </div>

          <table class="invoice-bill-table">
            <thead>
              <tr>
                <th>Description</th>
                <th class="text-right">Units</th>
                <th class="text-right">Amount (₹)</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Electricity Consumption charges (Domestic Grid)</td>
                <td class="text-right">180 kWh</td>
                <td class="text-right">₹1,120.00</td>
              </tr>
              <tr>
                <td>Fixed Infrastructure & Board Maintenance Charges</td>
                <td class="text-right">-</td>
                <td class="text-right">₹130.00</td>
              </tr>
              ${discountPercent > 0 ? `
                <tr style="color: var(--primary);">
                  <td>Green Segregation Reward (TrashVolt Voucher ${discountPercent}%)</td>
                  <td class="text-right">-</td>
                  <td class="text-right">-₹${discountAmount.toFixed(2)}</td>
                </tr>
              ` : ''}
              <tr class="total-row">
                <td>Total Net Payable Amount</td>
                <td></td>
                <td class="text-right">
                  ₹${totalBill.toFixed(2)}
                  ${discountPercent > 0 ? `<div class="discount-text">Saved ₹${discountAmount.toFixed(2)}!</div>` : ''}
                </td>
              </tr>
            </tbody>
          </table>

          <div style="display: flex; flex-direction: column; gap: 12px;">
            <button class="btn btn-primary" style="width: 100%;" id="pay-bill-btn">
              Proceed to Pay ₹${totalBill.toFixed(2)}
            </button>
            <p style="text-align: center; font-size: 11px; color: var(--text-muted);">
              Secure electrical grid payment gateway powered by State Electricity Board.
            </p>
          </div>
        </div>
      </div>
    `;

    // Bind Redeem Actions
    const btn300 = container.querySelector('#redeem-300-btn');
    const btn500 = container.querySelector('#redeem-500-btn');
    const cancelBtn = container.querySelector('#cancel-voucher-btn');
    const payBtn = container.querySelector('#pay-bill-btn');

    if (btn300) btn300.onclick = () => onRedeem(300, 10);
    if (btn500) btn500.onclick = () => onRedeem(500, 20);
    if (cancelBtn) {
      cancelBtn.onclick = () => {
        if (confirm('Cancel this voucher and restore your points?')) {
          onRedeem('cancel');
        }
      };
    }

    payBtn.onclick = () => {
      if (discountPercent > 0) {
        alert(`Congratulations! Payment of ₹${totalBill.toFixed(2)} successfully completed. Your TrashVolt green voucher (${discountCode}) saved you ₹${discountAmount.toFixed(2)}!`);
        onRedeem('pay');
      } else {
        alert(`Payment of ₹${baseBill.toFixed(2)} successfully completed. Next time, apply a TrashVolt voucher to receive discount benefits!`);
      }
    };
  },

  /**
   * Renders the dynamic administrator/employee stats, search panel and household manager
   */
  renderAdminDashboard(container, state, onAction) {
    // Stats calculation
    const totalHouses = state.households.length;
    const todayStr = new Date().toISOString().split('T')[0];
    const loggedToday = state.logs.filter(l => l.date === todayStr).length;
    const averageSegScore = state.logs.length > 0 
      ? (state.logs.reduce((acc, curr) => acc + curr.rating, 0) / state.logs.length).toFixed(1) 
      : 0;

    let filterQuery = '';

    const updateAdminView = () => {
      // Filter households by search text
      const filteredHouseholds = state.households.filter(h => 
        h.name.toLowerCase().includes(filterQuery.toLowerCase()) || 
        h.type.toLowerCase().includes(filterQuery.toLowerCase())
      );

      container.innerHTML = `
        <div class="stats-row">
          <div class="stat-card">
            <div class="stat-icon cyan">
              ${this.icons.users}
            </div>
            <div class="stat-info">
              <span class="stat-value">${totalHouses}</span>
              <span class="stat-label">Registered Households</span>
            </div>
          </div>

          <div class="stat-card">
            <div class="stat-icon green">
              <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                <polyline points="22 4 12 14.01 9 11.01"></polyline>
              </svg>
            </div>
            <div class="stat-info">
              <span class="stat-value">${loggedToday} / ${totalHouses}</span>
              <span class="stat-label">Collections Logged Today</span>
            </div>
          </div>

          <div class="stat-card">
            <div class="stat-icon gold">
              <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2">
                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
              </svg>
            </div>
            <div class="stat-info">
              <span class="stat-value">${averageSegScore} / 10</span>
              <span class="stat-label">Community Avg Segregation</span>
            </div>
          </div>
        </div>

        <div class="admin-grid">
          <!-- Left side: Household Registry list -->
          <div class="card" style="display: flex; flex-direction: column;">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px;">
              <h3 class="card-title" style="margin-bottom: 0;">
                ${this.icons.users}
                Households Registry
              </h3>
              <button class="btn btn-accent btn-sm" id="admin-add-house-btn">
                ${this.icons.plus} Add Household
              </button>
            </div>

            <div class="admin-toolbar">
              <div class="search-wrapper">
                ${this.icons.search}
                <input type="text" id="admin-search-houses" class="input-field search-field" placeholder="Search by name, flat or type..." value="${filterQuery}">
              </div>
            </div>

            <div class="households-list-wrapper">
              ${filteredHouseholds.length === 0 ? `
                <div style="text-align: center; color: var(--text-muted); padding: 40px 0;">
                  No households found matching "${filterQuery}"
                </div>
              ` : filteredHouseholds.map(h => {
                const logsCount = state.logs.filter(l => l.houseId === h.id).length;
                return `
                  <div class="household-row">
                    <div class="house-info">
                      <div class="house-icon">
                        <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2">
                          <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
                        </svg>
                      </div>
                      <div class="house-details">
                        <h4>${h.name}</h4>
                        <p>${h.type} • ${logsCount} collections logged</p>
                      </div>
                    </div>
                    
                    <div class="house-action">
                      <div style="text-align: right; margin-right: 16px;">
                        <div style="font-family: var(--font-title); font-size:16px; font-weight: 700; color:var(--primary);">${h.points}</div>
                        <div style="font-size: 9px; color: var(--text-muted); text-transform: uppercase;">Points</div>
                      </div>
                      <button class="btn btn-primary btn-sm log-btn" data-id="${h.id}">
                        Log Waste Collection
                      </button>
                    </div>
                  </div>
                `;
              }).join('')}
            </div>
          </div>

          <!-- Right side: Quick Collection Logger Workspace -->
          <div id="admin-logger-workspace">
            <div class="card" style="text-align: center; padding: 60px 40px; height: 100%; display: flex; flex-direction: column; justify-content: center; align-items: center;">
              <svg viewBox="0 0 24 24" width="48" height="48" fill="none" stroke="var(--text-muted)" stroke-width="1.5" style="margin-bottom: 20px; opacity: 0.5;">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                <polyline points="14 2 14 8 20 8"></polyline>
              </svg>
              <h4 style="font-size: 16px; margin-bottom: 8px;">Sanitation logger standby</h4>
              <p style="font-size: 13px; color: var(--text-muted); max-width: 280px; margin-bottom: 20px;">
                Select a household from the left registry panel to log their waste segregation score.
              </p>
            </div>
          </div>
        </div>
      `;

      // Bind search element
      const searchBox = container.querySelector('#admin-search-houses');
      searchBox.oninput = (e) => {
        filterQuery = e.target.value;
        // Keep focus by updating rows dynamically rather than full reload if possible,
        // but simple full repaint works perfectly and is reliable.
        setTimeout(() => {
          const freshSearch = container.querySelector('#admin-search-houses');
          freshSearch.focus();
          freshSearch.setSelectionRange(freshSearch.value.length, freshSearch.value.length);
        }, 0);
        updateAdminView();
      };

      // Add household button
      container.querySelector('#admin-add-house-btn').onclick = () => {
        onAction('add-household-dialog');
      };

      // Bind click on "Log Waste Collection"
      container.querySelectorAll('.log-btn').forEach(btn => {
        btn.onclick = () => {
          const houseId = btn.dataset.id;
          const workspace = container.querySelector('#admin-logger-workspace');
          TrashVoltUI.renderCollectionLogger(workspace, houseId, state, (logData) => {
            onAction('submit-log', logData);
          });
        };
      });
    };

    updateAdminView();
  },

  /**
   * Renders the dynamic logging editor for admin recording segregation rating
   */
  renderCollectionLogger(container, houseId, state, onSubmit) {
    const house = state.households.find(h => h.id === houseId);
    if (!house) return;

    let rating = 10;
    const categories = {
      organic: true,
      plastic: true,
      paper: true,
      metal: false,
      glass: false,
      ewaste: false
    };

    const remarksTemplate = {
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

    const updateLoggerView = () => {
      container.innerHTML = `
        <div class="card" style="height: 100%;">
          <h3 class="card-title">
            ${this.icons.logger}
            Waste Logger: ${house.name}
          </h3>

          <div style="margin-bottom: 20px; font-size: 13px; color: var(--text-muted); display: flex; justify-content: space-between;">
            <span>Household: <strong>${house.name} (${house.type})</strong></span>
            <span>Current Balance: <strong>${house.points} pts</strong></span>
          </div>

          <div class="form-group">
            <label class="form-label">Collection Date</label>
            <input type="date" id="logger-date" class="input-field" value="${new Date().toISOString().split('T')[0]}">
          </div>

          <!-- Segregation Score Slider -->
          <div class="segregation-slider-container">
            <div class="slider-header">
              <span style="font-size: 13px; font-weight:600;">Segregation Rating</span>
              <span class="slider-val-badge" id="slider-val-display">${rating} / 10</span>
            </div>
            
            <input type="range" id="logger-rating-slider" class="rating-slider" min="0" max="10" step="1" value="${rating}">
            
            <div class="slider-labels">
              <span>0 (None)</span>
              <span>5 (Average)</span>
              <span>10 (Perfect)</span>
            </div>
          </div>

          <!-- Waste categories check checklist -->
          <div class="form-group">
            <label class="form-label">Waste Categories Collected</label>
            <div class="waste-checklist-grid">
              
              <div class="waste-check-card">
                <input type="checkbox" id="cat-organic" ${categories.organic ? 'checked' : ''}>
                <label class="waste-check-lbl" for="cat-organic">
                  ${this.icons.organic} Organic / Wet
                </label>
              </div>

              <div class="waste-check-card">
                <input type="checkbox" id="cat-plastic" ${categories.plastic ? 'checked' : ''}>
                <label class="waste-check-lbl" for="cat-plastic">
                  ${this.icons.plastic} Dry Plastics
                </label>
              </div>

              <div class="waste-check-card">
                <input type="checkbox" id="cat-paper" ${categories.paper ? 'checked' : ''}>
                <label class="waste-check-lbl" for="cat-paper">
                  ${this.icons.paper} Paper/Cardboard
                </label>
              </div>

              <div class="waste-check-card">
                <input type="checkbox" id="cat-metal" ${categories.metal ? 'checked' : ''}>
                <label class="waste-check-lbl" for="cat-metal">
                  ${this.icons.metal} Metal Cans
                </label>
              </div>

              <div class="waste-check-card">
                <input type="checkbox" id="cat-glass" ${categories.glass ? 'checked' : ''}>
                <label class="waste-check-lbl" for="cat-glass">
                  ${this.icons.glass} Glass Bottles
                </label>
              </div>

              <div class="waste-check-card">
                <input type="checkbox" id="cat-ewaste" ${categories.ewaste ? 'checked' : ''}>
                <label class="waste-check-lbl" for="cat-ewaste">
                  ${this.icons.ewaste} E-Waste
                </label>
              </div>

            </div>
          </div>

          <div class="form-group">
            <label class="form-label" for="logger-notes">Remarks / Comments</label>
            <textarea id="logger-notes" class="input-field" rows="3" style="resize:none;" placeholder="Collector notes...">${remarksTemplate[rating]}</textarea>
          </div>

          <div style="display: flex; gap: 12px; margin-top: auto; padding-top: 10px;">
            <button class="btn btn-secondary" style="flex: 1;" id="logger-cancel-btn">Reset</button>
            <button class="btn btn-primary" style="flex: 2;" id="logger-submit-btn">Save & Reward Points</button>
          </div>
        </div>
      `;

      // Event binding
      const slider = container.querySelector('#logger-rating-slider');
      const valDisplay = container.querySelector('#slider-val-display');
      const notesArea = container.querySelector('#logger-notes');

      slider.oninput = (e) => {
        rating = parseInt(e.target.value);
        valDisplay.innerText = `${rating} / 10`;
        notesArea.value = remarksTemplate[rating];
      };

      // Checkboxes change tracker
      ['organic', 'plastic', 'paper', 'metal', 'glass', 'ewaste'].forEach(cat => {
        container.querySelector(`#cat-${cat}`).onchange = (e) => {
          categories[cat] = e.target.checked;
        };
      });

      container.querySelector('#logger-cancel-btn').onclick = () => {
        rating = 10;
        Object.keys(categories).forEach(k => {
          categories[k] = k === 'organic' || k === 'plastic' || k === 'paper';
        });
        updateLoggerView();
      };

      container.querySelector('#logger-submit-btn').onclick = () => {
        const date = container.querySelector('#logger-date').value;
        const notes = notesArea.value.trim();

        // Accumulate active categories Array
        const activeCategories = [];
        Object.keys(categories).forEach(k => {
          if (categories[k]) activeCategories.push(k);
        });

        if (activeCategories.length === 0) {
          alert('Please check at least one garbage category collected!');
          return;
        }

        // points rewarded = segregation rating
        const pointsAwarded = rating;

        onSubmit({
          houseId,
          date,
          rating,
          categories: activeCategories,
          pointsEarned: pointsAwarded,
          notes
        });
      };
    };

    updateLoggerView();
  },

  /**
   * Opens the "Add Household" dialog card inside modal-container
   */
  showAddHouseholdDialog(state, onAdd) {
    const modal = document.getElementById('modal-container');
    const modalTitle = document.getElementById('modal-title');
    const modalBody = document.getElementById('modal-body-content');

    modalTitle.innerHTML = `Register New Household`;
    
    modalBody.innerHTML = `
      <div style="display: flex; flex-direction: column; gap: 16px;">
        <div class="form-group" style="margin-bottom: 0;">
          <label class="form-label" for="add-house-name">Household/Resident Name</label>
          <input type="text" id="add-house-name" class="input-field" placeholder="e.g. Apartment 304, Villa 12">
        </div>
        <div class="form-group" style="margin-bottom: 0;">
          <label class="form-label" for="add-house-type">Property Type</label>
          <select id="add-house-type" class="select-input input-field">
            <option value="Apartment">Apartment</option>
            <option value="Villa">Villa / Individual House</option>
            <option value="Penthouse">Penthouse</option>
          </select>
        </div>
        <div class="form-group" style="margin-bottom: 0;">
          <label class="form-label" for="add-house-initial-pts">Initial Points Seed (Optional)</label>
          <input type="number" id="add-house-initial-pts" class="input-field" min="0" value="0" placeholder="Seed points for demo convenience">
        </div>
      </div>
      
      <div style="margin-top: 24px; display: flex; justify-content: flex-end; gap: 12px;">
        <button class="btn btn-secondary btn-sm" id="add-house-cancel-btn">Cancel</button>
        <button class="btn btn-primary btn-sm" id="add-house-save-btn">Add Household</button>
      </div>
    `;

    const closeDialog = () => modal.classList.add('hidden');

    modal.querySelector('#add-house-cancel-btn').onclick = closeDialog;
    modal.querySelector('#add-house-save-btn').onclick = () => {
      const name = modal.querySelector('#add-house-name').value.trim();
      const type = modal.querySelector('#add-house-type').value;
      const initialPts = parseInt(modal.querySelector('#add-house-initial-pts').value) || 0;

      if (name === '') {
        alert('Please fill out the household name!');
        return;
      }

      onAdd({ name, type, points: initialPts });
      closeDialog();
    };

    modal.classList.remove('hidden');
  }
};
