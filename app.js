// HEXA Events Core Application Engine - Horizontal System Layout
document.addEventListener("DOMContentLoaded", () => {
  const data = window.HEXA_DATA;
  let activeModule = "dashboard";
  let chartInstances = {};

  // All 17 Admin Modules configured for Horizontal Navigation
  const modulesList = [
    { id: "dashboard", label: "Dashboard", icon: "layout-dashboard" },
    { id: "users", label: "Users", icon: "users" },
    { id: "coordinators", label: "Coordinators", icon: "user-check" },
    { id: "events", label: "Events", icon: "calendar" },
    { id: "participants", label: "Participants", icon: "award" },
    { id: "ai-insights", label: "AI Insights", icon: "sparkles" },
    { id: "analytics", label: "Analytics", icon: "bar-chart-3" },
    { id: "reports", label: "Reports", icon: "file-text" },
    { id: "communication", label: "Communication", icon: "message-square" },
    { id: "notifications", label: "Notifications", icon: "bell" },
    { id: "rbac", label: "RBAC Matrix", icon: "shield" },
    { id: "audit", label: "Audit Logs", icon: "file-clock" },
    { id: "ai-config", label: "AI Setup", icon: "sliders" },
    { id: "datasources", label: "Data Sources", icon: "database" },
    { id: "security", label: "Security", icon: "lock" },
    { id: "profile", label: "Profile", icon: "user" },
    { id: "settings", label: "Settings", icon: "settings" }
  ];

  // Render Horizontal Navigation Bar
  function renderHorizontalNav() {
    const navContainer = document.getElementById("horizontal-nav");
    if (!navContainer) return;
    navContainer.innerHTML = "";

    modulesList.forEach(item => {
      const navItem = document.createElement("a");
      navItem.className = `hnav-item ${item.id === activeModule ? "active" : ""}`;
      navItem.dataset.module = item.id;
      navItem.innerHTML = `<i data-lucide="${item.icon}" style="width: 16px; height: 16px;"></i> <span>${item.label}</span>`;
      navItem.addEventListener("click", () => switchModule(item.id));
      navContainer.appendChild(navItem);
    });

    if (window.lucide) window.lucide.createIcons();
  }

  // Toast Notification System
  function showToast(message, type = "success") {
    const container = document.getElementById("toast-container");
    if (!container) return;
    const toast = document.createElement("div");
    toast.className = "toast";
    const iconName = type === "success" ? "check-circle" : type === "warning" ? "alert-triangle" : "info";
    toast.innerHTML = `<i data-lucide="${iconName}" style="width: 18px; height: 18px; color: var(--color-${type === "success" ? "success" : "warning"});"></i> <span>${message}</span>`;
    container.appendChild(toast);
    if (window.lucide) window.lucide.createIcons();
    setTimeout(() => {
      toast.style.opacity = "0";
      setTimeout(() => toast.remove(), 300);
    }, 4000);
  }

  // Governance Audit Log Generator (Rule 23)
  function recordAuditLog(moduleName, actionType, details, severity = "Medium") {
    const now = new Date().toISOString().replace('T', ' ').substring(0, 19);
    const newLog = {
      id: `AUD-${Math.floor(8922 + Math.random() * 1000)}`,
      timestamp: now,
      user: `${data.currentUser.name} (Admin)`,
      module: moduleName,
      action: actionType,
      details: details,
      ip: "192.168.1.42",
      severity: severity
    };
    data.auditLogs.unshift(newLog);
    showToast(`Audit Log Generated: [${actionType}]`, "success");
  }

  // Confirmation Modal System (Governance Rule 22)
  function showConfirmationModal(title, desc, consequence, onConfirm, isDanger = false) {
    const backdrop = document.getElementById("confirmation-modal");
    const titleEl = document.getElementById("modal-title");
    const descEl = document.getElementById("modal-desc");
    const iconWrapper = document.getElementById("modal-icon-wrapper");
    const confirmBtn = document.getElementById("modal-confirm-btn");
    const cancelBtn = document.getElementById("modal-cancel-btn");

    titleEl.textContent = title;
    descEl.textContent = `${desc} Consequence: ${consequence}`;
    iconWrapper.className = `modal-icon ${isDanger ? "danger" : "warning"}`;
    confirmBtn.className = `btn ${isDanger ? "btn-danger" : "btn-primary"}`;

    backdrop.classList.add("active");

    const closeModal = () => {
      backdrop.classList.remove("active");
      confirmBtn.onclick = null;
      cancelBtn.onclick = null;
    };

    cancelBtn.onclick = closeModal;
    confirmBtn.onclick = () => {
      closeModal();
      onConfirm();
    };
  }

  // Module Router & Renderer
  function switchModule(moduleId) {
    activeModule = moduleId;
    renderHorizontalNav();

    const canvas = document.getElementById("content-canvas");
    if (!canvas) return;
    canvas.innerHTML = "";

    // Destroy chart instances on module switch
    Object.keys(chartInstances).forEach(key => {
      if (chartInstances[key]) chartInstances[key].destroy();
    });
    chartInstances = {};

    switch (moduleId) {
      case "dashboard": renderDashboard(canvas); break;
      case "users": renderUserManagement(canvas); break;
      case "rbac": renderRBAC(canvas); break;
      case "events": renderEventManagement(canvas); break;
      case "coordinators": renderCoordinators(canvas); break;
      case "participants": renderParticipants(canvas); break;
      case "ai-insights": renderAIInsights(canvas); break;
      case "analytics": renderAnalyticsCenter(canvas); break;
      case "reports": renderReportsCenter(canvas); break;
      case "communication": renderCommunicationCenter(canvas); break;
      case "notifications": renderNotificationCenter(canvas); break;
      case "audit": renderAuditLogs(canvas); break;
      case "ai-config": renderAIConfig(canvas); break;
      case "datasources": renderDataSources(canvas); break;
      case "security": renderSecurity(canvas); break;
      case "profile": renderAdminProfile(canvas); break;
      case "settings": renderPlatformSettings(canvas); break;
      default: renderDashboard(canvas); break;
    }

    if (window.lucide) window.lucide.createIcons();
  }

  /* ---------------- 1. HORIZONTAL DASHBOARD ---------------- */
  function renderDashboard(container) {
    container.innerHTML = `
      <div class="hero-banner">
        <div class="hero-greeting">Good Afternoon, ${data.currentUser.name}</div>
        <div class="hero-subtext">${data.currentUser.department} • ${data.currentUser.role} Enterprise Dashboard</div>
        <div class="hero-ai-badge">
          <i data-lucide="sparkles" style="width: 16px; height: 16px;"></i>
          AI Quick Summary: Registrations increased by +17% today. AI & Deep Learning Summit approaching capacity limits.
        </div>
      </div>

      <!-- 6 Horizontal KPI Cards Row -->
      <div class="grid-6">
        <div class="kpi-card">
          <div class="kpi-header"><span class="kpi-title">Total Employees</span><div class="kpi-icon"><i data-lucide="users"></i></div></div>
          <div class="kpi-value">${data.stats.totalEmployees.toLocaleString()}</div>
          <div class="kpi-trend trend-up"><i data-lucide="trending-up" style="width:12px;"></i> +12% this month</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-header"><span class="kpi-title">Active Events</span><div class="kpi-icon"><i data-lucide="calendar"></i></div></div>
          <div class="kpi-value">${data.stats.activeEvents}</div>
          <div class="kpi-trend trend-up"><i data-lucide="trending-up" style="width:12px;"></i> 4 Live Now</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-header"><span class="kpi-title">Coordinators</span><div class="kpi-icon"><i data-lucide="user-check"></i></div></div>
          <div class="kpi-value">${data.stats.totalCoordinators}</div>
          <div class="kpi-trend trend-up">48 SSO Active</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-header"><span class="kpi-title">Pending Approvals</span><div class="kpi-icon"><i data-lucide="clock"></i></div></div>
          <div class="kpi-value" style="color: var(--color-warning);">${data.stats.pendingApprovals}</div>
          <div class="kpi-trend trend-down">Action required</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-header"><span class="kpi-title">Total Revenue</span><div class="kpi-icon"><i data-lucide="dollar-sign"></i></div></div>
          <div class="kpi-value">${data.stats.totalRevenue}</div>
          <div class="kpi-trend trend-up">+18% YoY</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-header"><span class="kpi-title">Platform Health</span><div class="kpi-icon"><i data-lucide="activity"></i></div></div>
          <div class="kpi-value" style="color: var(--color-success);">${data.stats.platformHealth}</div>
          <div class="kpi-trend trend-up">0 Security Alerts</div>
        </div>
      </div>

      <!-- Horizontal AI Assistant Banner Card -->
      <div class="card-table-wrapper" style="padding: 20px; background: linear-gradient(90deg, var(--bg-card) 0%, var(--color-primary-light) 100%); margin-bottom: 24px;">
        <div style="display: flex; align-items: center; justify-content: space-between; gap: 20px; flex-wrap: wrap;">
          <div style="display: flex; align-items: center; gap: 14px;">
            <div style="width: 42px; height: 42px; background: var(--color-primary); color: #fff; border-radius: 10px; display: flex; align-items: center; justify-content: center;">
              <i data-lucide="sparkles" style="width: 22px; height: 22px;"></i>
            </div>
            <div>
              <h3 style="font-size: 15px; font-weight: 800; color: var(--color-primary);">AI Automated Platform Insights</h3>
              <p style="font-size: 13px; color: var(--text-muted);">Real-time risk alerts & workload capacity warnings.</p>
            </div>
          </div>
          <div style="display: flex; gap: 16px; flex-wrap: wrap;">
            <div class="insight-mini-card" style="margin: 0; background: var(--bg-surface);">
              <div class="insight-mini-header"><span class="insight-mini-title">Registration Surge</span><span class="badge badge-success">+17% Delta</span></div>
              <p class="insight-mini-desc">AI Summit registration doubled following campaign.</p>
            </div>
            <div class="insight-mini-card" style="margin: 0; background: var(--bg-surface);">
              <div class="insight-mini-header"><span class="insight-mini-title">Workload Warning</span><span class="badge badge-warning">Rule 13 Flag</span></div>
              <p class="insight-mini-desc">Alex Rivera reaches 3 assigned events in Sept.</p>
            </div>
          </div>
        </div>
      </div>

      <!-- Charts Horizontal Row -->
      <div class="grid-2">
        <div class="card-table-wrapper" style="padding: 20px;">
          <div class="card-header-row" style="padding: 0 0 16px 0;">
            <div class="card-title">Registration Activity Trend (Weekly)</div>
            <span class="badge badge-primary">Live Data</span>
          </div>
          <canvas id="dashboard-reg-chart" height="160"></canvas>
        </div>

        <div class="card-table-wrapper" style="padding: 20px;">
          <div class="card-header-row" style="padding: 0 0 16px 0;">
            <div class="card-title">Event Health Breakdown</div>
          </div>
          <canvas id="dashboard-health-chart" height="160"></canvas>
        </div>
      </div>

      <!-- Upcoming Events Overview Table -->
      <div class="card-table-wrapper">
        <div class="card-header-row">
          <div class="card-title">Active & Upcoming Events Roster</div>
          <button class="btn btn-secondary" onclick="document.querySelector('[data-module=events]').click()">View All Events</button>
        </div>
        <table class="data-table">
          <thead>
            <tr>
              <th>Event Title</th>
              <th>Category</th>
              <th>Date & Time</th>
              <th>Coordinator</th>
              <th>Registration Progress</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            ${data.events.map(e => `
              <tr>
                <td><strong>${e.title}</strong></td>
                <td><span class="badge badge-accent">${e.category}</span></td>
                <td>${e.date} • ${e.time}</td>
                <td>${e.coordinator.name}</td>
                <td>
                  <div class="progress-bar-container">
                    <div class="progress-track"><div class="progress-fill" style="width: ${Math.min(100, (e.registered/e.capacity)*100)}%;"></div></div>
                    <span class="progress-text">${e.registered}/${e.capacity}</span>
                  </div>
                </td>
                <td><span class="badge ${e.status === 'Published' ? 'badge-success' : 'badge-warning'}">${e.status}</span></td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    `;

    setTimeout(() => {
      const ctx1 = document.getElementById("dashboard-reg-chart")?.getContext("2d");
      if (ctx1 && typeof Chart !== 'undefined') {
        chartInstances.regChart = new Chart(ctx1, {
          type: 'line',
          data: {
            labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
            datasets: [{
              label: 'Registrations 2026',
              data: [120, 190, 300, 250, 420, 380, 462],
              borderColor: '#2563EB',
              backgroundColor: 'rgba(37, 99, 235, 0.1)',
              fill: true,
              tension: 0.4
            }]
          },
          options: { responsive: true, plugins: { legend: { display: false } } }
        });
      } else if (ctx1) {
        // Fallback visual bar graph if CDN is offline
        const parent = ctx1.canvas.parentElement;
        parent.innerHTML = `
          <div style="display:flex; align-items:flex-end; gap:12px; height:140px; padding-top:20px;">
            <div style="flex:1; background:var(--color-primary-light); height:30%; border-radius:4px; text-align:center; font-size:10px;">Mon</div>
            <div style="flex:1; background:var(--color-primary-light); height:45%; border-radius:4px; text-align:center; font-size:10px;">Tue</div>
            <div style="flex:1; background:var(--color-primary-light); height:70%; border-radius:4px; text-align:center; font-size:10px;">Wed</div>
            <div style="flex:1; background:var(--color-primary-light); height:60%; border-radius:4px; text-align:center; font-size:10px;">Thu</div>
            <div style="flex:1; background:var(--color-primary); height:90%; border-radius:4px; text-align:center; font-size:10px; color:#fff;">Fri</div>
            <div style="flex:1; background:var(--color-primary); height:85%; border-radius:4px; text-align:center; font-size:10px; color:#fff;">Sat</div>
            <div style="flex:1; background:var(--color-primary); height:100%; border-radius:4px; text-align:center; font-size:10px; color:#fff;">Sun</div>
          </div>
        `;
      }

      const ctx2 = document.getElementById("dashboard-health-chart")?.getContext("2d");
      if (ctx2 && typeof Chart !== 'undefined') {
        chartInstances.healthChart = new Chart(ctx2, {
          type: 'doughnut',
          data: {
            labels: ['Published', 'Drafts', 'Completed', 'Waitlisted'],
            datasets: [{
              data: [14, 5, 28, 4],
              backgroundColor: ['#22C55E', '#F59E0B', '#2563EB', '#06B6D4']
            }]
          },
          options: { responsive: true, plugins: { legend: { position: 'bottom' } } }
        });
      } else if (ctx2) {
        const parent = ctx2.canvas.parentElement;
        parent.innerHTML = `
          <div style="display:flex; flex-direction:column; gap:8px; padding:10px 0;">
            <div style="display:flex; justify-content:space-between; font-size:12px;"><span style="color:#22C55E; font-weight:700;">● Published</span> <span>14 Events (27%)</span></div>
            <div style="display:flex; justify-content:space-between; font-size:12px;"><span style="color:#2563EB; font-weight:700;">● Completed</span> <span>28 Events (55%)</span></div>
            <div style="display:flex; justify-content:space-between; font-size:12px;"><span style="color:#F59E0B; font-weight:700;">● Drafts</span> <span>5 Events (10%)</span></div>
            <div style="display:flex; justify-content:space-between; font-size:12px;"><span style="color:#06B6D4; font-weight:700;">● Waitlisted</span> <span>4 Events (8%)</span></div>
          </div>
        `;
      }
    }, 100);
  }

  /* ---------------- 2. USER & EMPLOYEE MANAGEMENT ---------------- */
  function renderUserManagement(container) {
    container.innerHTML = `
      <div class="page-header">
        <div>
          <h1 class="page-title">User & Employee Management</h1>
          <p class="page-subtitle">Directory, role provisioning, and access management (Rule 17: Soft-deactivation enforced)</p>
        </div>
        <button class="btn btn-primary" id="btn-invite-user"><i data-lucide="user-plus"></i> + Invite Employee</button>
      </div>

      <div class="filter-bar">
        <div class="filter-group">
          <input type="text" class="form-input" id="user-search" placeholder="Search user by name or email..." style="width: 280px;">
          <select class="form-select" id="user-role-filter">
            <option value="">All Roles</option>
            <option value="Admin">Admin</option>
            <option value="Coordinator">Coordinator</option>
            <option value="Organizer">Organizer</option>
            <option value="Participant">Participant</option>
            <option value="HR / Manager">HR / Manager</option>
          </select>
        </div>
        <button class="btn btn-secondary" id="btn-export-users"><i data-lucide="download"></i> Export Directory (CSV)</button>
      </div>

      <div class="card-table-wrapper">
        <table class="data-table">
          <thead>
            <tr>
              <th>Employee ID</th>
              <th>Name & Email</th>
              <th>Role</th>
              <th>Department</th>
              <th>Status</th>
              <th>Last Login</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody id="users-table-body">
            ${data.users.map(u => `
              <tr>
                <td><strong>${u.id}</strong></td>
                <td>
                  <div style="font-weight: 600;">${u.name}</div>
                  <div style="font-size: 11px; color: var(--text-muted);">${u.email}</div>
                </td>
                <td><span class="badge badge-primary">${u.role}</span></td>
                <td>${u.department}</td>
                <td><span class="badge ${u.status === 'Active' ? 'badge-success' : 'badge-error'}">${u.status}</span></td>
                <td>${u.lastLogin}</td>
                <td>
                  <button class="btn btn-secondary btn-deactivate-user" data-id="${u.id}" data-name="${u.name}" style="padding: 4px 8px; font-size: 11px;">
                    ${u.status === 'Active' ? 'Deactivate' : 'Reactivate'}
                  </button>
                </td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    `;

    document.getElementById("btn-invite-user")?.addEventListener("click", () => {
      showConfirmationModal(
        "Invite New Employee",
        "Send an organizational onboarding invitation link to a new team member.",
        "An invite email will be dispatched with initial RBAC role assignment.",
        () => {
          recordAuditLog("User Management", "INVITE_EMPLOYEE", "Sent onboarding invitation link to new user.", "Low");
          showToast("Employee invitation link sent successfully!");
        }
      );
    });

    document.querySelectorAll(".btn-deactivate-user").forEach(btn => {
      btn.addEventListener("click", (e) => {
        const id = e.target.dataset.id;
        const name = e.target.dataset.name;
        showConfirmationModal(
          `Deactivate Account: ${name}`,
          `Are you sure you want to deactivate ${name}'s platform access?`,
          "Per Governance Rule 17, historical records remain intact, but the user is blocked from logging in.",
          () => {
            const user = data.users.find(u => u.id === id);
            if (user) {
              user.status = user.status === "Active" ? "Inactive" : "Active";
              recordAuditLog("User Management", "DEACTIVATE_USER", `Toggled user status for ${name} (${id}) to ${user.status}`, "High");
              renderUserManagement(container);
            }
          },
          true
        );
      });
    });
  }

  /* ---------------- 3. RBAC PERMISSIONS ---------------- */
  function renderRBAC(container) {
    container.innerHTML = `
      <div class="page-header">
        <div>
          <h1 class="page-title">Role & Permission Management (RBAC)</h1>
          <p class="page-subtitle">Granular access control matrix across platform capabilities (Governance Rule 14)</p>
        </div>
        <button class="btn btn-primary" id="btn-save-rbac"><i data-lucide="save"></i> Save RBAC Changes</button>
      </div>

      <div class="card-table-wrapper">
        <div class="card-header-row">
          <div class="card-title">Permission Matrix</div>
          <span class="governance-rule-badge"><i data-lucide="shield"></i> Rule 14 Enforced</span>
        </div>
        <table class="data-table">
          <thead>
            <tr>
              <th>Module Area</th>
              <th>Admin</th>
              <th>Coordinator</th>
              <th>Organizer</th>
              <th>Participant</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Dashboard & Platform Health</strong></td>
              <td><span class="badge badge-success">Full Governance</span></td>
              <td><span class="badge badge-accent">Assigned Events</span></td>
              <td><span class="badge badge-accent">Assigned Events</span></td>
              <td><span class="badge badge-primary">Personal View</span></td>
            </tr>
            <tr>
              <td><strong>Approve / Reject Registrations</strong></td>
              <td><span class="badge badge-error" title="Rule 2: Admin cannot approve/reject attendee registrations directly">Forbidden (Rule 2)</span></td>
              <td><span class="badge badge-success">Full Control</span></td>
              <td><span class="badge badge-warning">No Approval Right</span></td>
              <td><span class="badge badge-error">N/A</span></td>
            </tr>
            <tr>
              <td><strong>Mark Attendance & Scan QR</strong></td>
              <td><span class="badge badge-error" title="Rule 4: Attendance capture belongs to Coordinators & Event Team">Forbidden (Rule 4)</span></td>
              <td><span class="badge badge-success">Full Control</span></td>
              <td><span class="badge badge-success">Event Team</span></td>
              <td><span class="badge badge-error">Self QR Display Only</span></td>
            </tr>
            <tr>
              <td><strong>Assign Event Coordinators</strong></td>
              <td><span class="badge badge-success">Full Control (Rule 11)</span></td>
              <td><span class="badge badge-error">No Self-Assign</span></td>
              <td><span class="badge badge-error">No Permission</span></td>
              <td><span class="badge badge-error">No Permission</span></td>
            </tr>
            <tr>
              <td><strong>Audit Logs & Security Settings</strong></td>
              <td><span class="badge badge-success">Full Read/Configure</span></td>
              <td><span class="badge badge-error">Forbidden</span></td>
              <td><span class="badge badge-error">Forbidden</span></td>
              <td><span class="badge badge-error">Forbidden</span></td>
            </tr>
          </tbody>
        </table>
      </div>
    `;

    document.getElementById("btn-save-rbac")?.addEventListener("click", () => {
      showConfirmationModal(
        "Update RBAC Permission Matrix",
        "Publish system-wide access policy changes.",
        "Updated permission bounds apply to all future logins (Rule 26).",
        () => {
          recordAuditLog("RBAC", "UPDATE_RBAC_MATRIX", "Saved system RBAC permission matrix changes.", "High");
        }
      );
    });
  }

  /* ---------------- 4. EVENT MANAGEMENT ---------------- */
  function renderEventManagement(container) {
    container.innerHTML = `
      <div class="page-header">
        <div>
          <h1 class="page-title">Event Management</h1>
          <p class="page-subtitle">Configure, publish, and lifecycle-manage platform events</p>
        </div>
        <button class="btn btn-primary" id="btn-create-event"><i data-lucide="plus-circle"></i> + Create Event</button>
      </div>

      <div class="grid-4">
        ${data.events.map(e => `
          <div class="kpi-card" style="min-height: 220px;">
            <div>
              <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 8px;">
                <span class="badge badge-accent">${e.category}</span>
                <span class="badge ${e.status === 'Published' ? 'badge-success' : e.status === 'Draft' ? 'badge-warning' : 'badge-primary'}">${e.status}</span>
              </div>
              <h3 style="font-size: 15px; font-weight: 700; margin-bottom: 6px;">${e.title}</h3>
              <p style="font-size: 12px; color: var(--text-muted); margin-bottom: 12px;"><i data-lucide="calendar" style="width: 12px;"></i> ${e.date} • ${e.venue}</p>
            </div>
            <div>
              <div style="font-size: 12px; margin-bottom: 6px; color: var(--text-muted);">Coordinator: <strong>${e.coordinator.name}</strong></div>
              <div class="progress-bar-container" style="margin-bottom: 14px;">
                <div class="progress-track"><div class="progress-fill" style="width: ${(e.registered/e.capacity)*100}%;"></div></div>
                <span class="progress-text">${e.registered}/${e.capacity}</span>
              </div>
              <div style="display: flex; gap: 8px;">
                <button class="btn btn-secondary" style="flex:1; padding: 6px; font-size: 11px;">Edit Setup</button>
                <button class="btn btn-danger btn-soft-archive" data-id="${e.id}" data-title="${e.title}" style="padding: 6px; font-size: 11px;">Archive (Rule 7)</button>
              </div>
            </div>
          </div>
        `).join('')}
      </div>
    `;

    document.getElementById("btn-create-event")?.addEventListener("click", () => {
      showConfirmationModal(
        "Create New Event Draft",
        "Initialize a new event creation workflow.",
        "Per Governance Rule 12, a Coordinator must be assigned before publishing.",
        () => {
          recordAuditLog("Event Management", "CREATE_EVENT_DRAFT", "Created new event draft.", "Medium");
        }
      );
    });

    document.querySelectorAll(".btn-soft-archive").forEach(btn => {
      btn.addEventListener("click", (e) => {
        const title = e.currentTarget.dataset.title;
        showConfirmationModal(
          `Archive Event: ${title}`,
          `Are you sure you want to soft-archive "${title}"?`,
          "Per Governance Rule 7, hard permanent deletion is blocked. The event will remain discoverable in historical audit reports.",
          () => {
            recordAuditLog("Event Management", "ARCHIVE_EVENT", `Soft-archived event "${title}" per Rule 7.`, "High");
            showToast(`Event "${title}" moved to archive store.`);
          },
          true
        );
      });
    });
  }

  /* ---------------- 5. COORDINATORS ---------------- */
  function renderCoordinators(container) {
    container.innerHTML = `
      <div class="page-header">
        <div>
          <h1 class="page-title">Coordinator & Organizer Assignment</h1>
          <p class="page-subtitle">Balance workload across the coordinator pool (Rule 13: Workload Limit Warning Enforced)</p>
        </div>
        <button class="btn btn-primary" id="btn-add-coordinator"><i data-lucide="user-plus"></i> + Add Coordinator</button>
      </div>

      <div class="card-table-wrapper">
        <table class="data-table">
          <thead>
            <tr>
              <th>Coordinator Name</th>
              <th>Department</th>
              <th>Assigned Events</th>
              <th>Workload Meter</th>
              <th>Performance Score</th>
              <th>SSO Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            ${data.coordinators.map(c => `
              <tr>
                <td style="display: flex; align-items: center; gap: 10px;">
                  <img src="${c.avatar}" style="width: 32px; height: 32px; border-radius: 50%; object-fit: cover;">
                  <div>
                    <div style="font-weight: 600;">${c.name}</div>
                    <div style="font-size: 11px; color: var(--text-muted);">${c.email}</div>
                  </div>
                </td>
                <td>${c.department}</td>
                <td><strong>${c.eventsAssigned} / ${c.maxEvents} Events</strong></td>
                <td>
                  <div class="progress-bar-container">
                    <div class="progress-track">
                      <div class="progress-fill" style="width: ${(c.eventsAssigned/c.maxEvents)*100}%; background: ${c.eventsAssigned >= c.maxEvents ? 'var(--color-error)' : 'var(--color-primary)'};"></div>
                    </div>
                    <span class="progress-text">${Math.round((c.eventsAssigned/c.maxEvents)*100)}%</span>
                  </div>
                </td>
                <td><span class="badge badge-success">${c.performanceScore}% Score</span></td>
                <td><span class="badge ${c.ssoEnabled ? 'badge-success' : 'badge-warning'}">${c.ssoEnabled ? 'SSO Active' : 'Email Only'}</span></td>
                <td>
                  <button class="btn btn-secondary btn-assign-event" data-name="${c.name}" data-workload="${c.eventsAssigned}" data-max="${c.maxEvents}" style="padding: 4px 8px; font-size: 11px;">
                    Assign Event
                  </button>
                </td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    `;

    document.querySelectorAll(".btn-assign-event").forEach(btn => {
      btn.addEventListener("click", (e) => {
        const name = e.target.dataset.name;
        const workload = parseInt(e.target.dataset.workload);
        const max = parseInt(e.target.dataset.max);

        if (workload >= max) {
          showConfirmationModal(
            `Rule 13 Warning: Workload Limit Exceeded`,
            `Coordinator ${name} is currently at max capacity (${workload}/${max} assigned events).`,
            "Assigning an additional overlapping event exceeds configured workload limits. Proceeding will log a high-severity governance alert.",
            () => {
              recordAuditLog("Coordinator Assignment", "FORCE_ASSIGN_COORDINATOR", `Over-assigned coordinator ${name} exceeding Rule 13 workload threshold.`, "High");
            },
            true
          );
        } else {
          showToast(`Assigned new event to Coordinator ${name}. Workload updated.`);
          recordAuditLog("Coordinator Assignment", "ASSIGN_COORDINATOR", `Assigned event to coordinator ${name}.`, "Low");
        }
      });
    });
  }

  /* ---------------- 6. PARTICIPANTS ---------------- */
  function renderParticipants(container) {
    container.innerHTML = `
      <div class="page-header">
        <div>
          <h1 class="page-title">Participant Oversight & Gamification Profile</h1>
          <p class="page-subtitle">Gamified engagement roster, XP standing, and leaderboard (Rule 2 & 4 Restraints Active)</p>
        </div>
      </div>

      <div class="grid-4">
        ${data.gamifiedParticipants.map(p => `
          <div class="kpi-card" style="text-align: center; align-items: center; padding: 24px;">
            <div style="position: relative; margin-bottom: 12px;">
              <img src="${p.avatar}" style="width: 72px; height: 72px; border-radius: 50%; border: 3px solid var(--color-primary);">
              <span class="badge badge-accent" style="position: absolute; bottom: -6px; left: 50%; transform: translateX(-50%); font-size: 10px;">${p.rank}</span>
            </div>
            <h3 style="font-weight: 800; font-size: 16px; margin-bottom: 2px;">${p.name}</h3>
            <div style="font-size: 12px; color: var(--text-muted); margin-bottom: 10px;">${p.department}</div>
            <span class="badge badge-primary" style="margin-bottom: 16px;">${p.level}</span>

            <div style="display: flex; justify-content: space-around; width: 100%; border-top: 1px solid var(--border-color); padding-top: 14px;">
              <div>
                <div style="font-size: 11px; color: var(--text-muted);">Total XP</div>
                <div style="font-weight: 800; color: var(--color-primary); font-size: 16px;">${p.xp.toLocaleString()}</div>
              </div>
              <div>
                <div style="font-size: 11px; color: var(--text-muted);">Badges</div>
                <div style="font-weight: 800; color: var(--color-secondary); font-size: 16px;">${p.badges}</div>
              </div>
              <div>
                <div style="font-size: 11px; color: var(--text-muted);">Joined</div>
                <div style="font-weight: 800; color: var(--color-success); font-size: 16px;">${p.eventsJoined}</div>
              </div>
            </div>
          </div>
        `).join('')}
      </div>
    `;
  }

  /* ---------------- 7. AI INSIGHTS ---------------- */
  function renderAIInsights(container) {
    container.innerHTML = `
      <div class="page-header">
        <div>
          <h1 class="page-title">AI Insights Center</h1>
          <p class="page-subtitle">Plain-language predictive analytics, risk detection, and automated recommendations (Rule 10 Enforced)</p>
        </div>
      </div>

      <div style="display: flex; flex-direction: column; gap: 20px;">
        ${data.aiInsights.map(insight => `
          <div class="card-table-wrapper" style="padding: 24px;">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px;">
              <span class="badge ${insight.badgeClass}">${insight.badge}</span>
              <span style="font-size: 12px; font-weight: 700; color: var(--color-primary);">${insight.confidence}</span>
            </div>
            <h3 style="font-size: 18px; font-weight: 800; margin-bottom: 8px;">${insight.title}</h3>
            <p style="font-size: 14px; color: var(--text-muted); margin-bottom: 16px; line-height: 1.6;">${insight.description}</p>
            <div style="background-color: var(--bg-canvas); padding: 14px; border-radius: 10px; border-left: 4px solid var(--color-primary);">
              <div style="font-size: 12px; font-weight: 700; color: var(--text-main); margin-bottom: 4px;">Recommended Next Action:</div>
              <div style="font-size: 13px; color: var(--text-muted);">${insight.recommendedAction}</div>
            </div>
          </div>
        `).join('')}
      </div>
    `;
  }

  /* ---------------- 8. ANALYTICS ---------------- */
  function renderAnalyticsCenter(container) {
    container.innerHTML = `
      <div class="page-header">
        <div>
          <h1 class="page-title">Analytics Center</h1>
          <p class="page-subtitle">Deep filterable visualizations across registration, revenue, attendance, and coordinator NPS</p>
        </div>
        <button class="btn btn-secondary" id="btn-export-analytics"><i data-lucide="download"></i> Export Analytics Report</button>
      </div>

      <div class="grid-2">
        <div class="card-table-wrapper" style="padding: 20px;">
          <div class="card-header-row" style="padding: 0 0 16px 0;">
            <div class="card-title">Monthly Registration Growth</div>
          </div>
          <canvas id="analytics-growth-chart" height="180"></canvas>
        </div>

        <div class="card-table-wrapper" style="padding: 20px;">
          <div class="card-header-row" style="padding: 0 0 16px 0;">
            <div class="card-title">Department Participation Share</div>
          </div>
          <canvas id="analytics-dept-chart" height="180"></canvas>
        </div>
      </div>
    `;

    setTimeout(() => {
      const ctx1 = document.getElementById("analytics-growth-chart")?.getContext("2d");
      if (ctx1 && typeof Chart !== 'undefined') {
        chartInstances.growthChart = new Chart(ctx1, {
          type: 'bar',
          data: {
            labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'],
            datasets: [{ label: 'Registrations', data: [1200, 1500, 1800, 2100, 2400, 2800, 3100], backgroundColor: '#2563EB' }]
          },
          options: { responsive: true }
        });
      }

      const ctx2 = document.getElementById("analytics-dept-chart")?.getContext("2d");
      if (ctx2 && typeof Chart !== 'undefined') {
        chartInstances.deptChart = new Chart(ctx2, {
          type: 'pie',
          data: {
            labels: ['Engineering', 'Data Science', 'Security', 'Design', 'Product'],
            datasets: [{ data: [35, 25, 20, 12, 8], backgroundColor: ['#2563EB', '#4F46E5', '#06B6D4', '#22C55E', '#F59E0B'] }]
          },
          options: { responsive: true }
        });
      }
    }, 100);
  }

  /* ---------------- 9. REPORTS ---------------- */
  function renderReportsCenter(container) {
    container.innerHTML = `
      <div class="page-header">
        <div>
          <h1 class="page-title">Reports Center</h1>
          <p class="page-subtitle">Formal read-only snapshot reports (Rule 25: Static snapshot principle enforced)</p>
        </div>
        <button class="btn btn-primary" id="btn-generate-report"><i data-lucide="plus"></i> + Generate New Report Snapshot</button>
      </div>

      <div class="card-table-wrapper">
        <table class="data-table">
          <thead>
            <tr>
              <th>Report Title</th>
              <th>Category</th>
              <th>Generated On</th>
              <th>Generated By</th>
              <th>Format</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Q2 Platform Attendance & Completion Summary</strong></td>
              <td>Attendance</td>
              <td>2026-07-01 10:00 AM</td>
              <td>Ramya Krishnan</td>
              <td><span class="badge badge-primary">PDF Snapshot</span></td>
              <td><button class="btn btn-secondary" onclick="HEXA_APP.downloadReport('Q2_Attendance_Report.pdf')" style="padding:4px 8px; font-size:11px;">Download PDF</button></td>
            </tr>
            <tr>
              <td><strong>Annual Governance & Security Audit Trail</strong></td>
              <td>Governance</td>
              <td>2026-06-15 04:30 PM</td>
              <td>System Automator</td>
              <td><span class="badge badge-accent">CSV Data</span></td>
              <td><button class="btn btn-secondary" onclick="HEXA_APP.downloadReport('Audit_Trail_2026.csv')" style="padding:4px 8px; font-size:11px;">Download CSV</button></td>
            </tr>
          </tbody>
        </table>
      </div>
    `;

    document.getElementById("btn-generate-report")?.addEventListener("click", () => {
      showConfirmationModal(
        "Generate Formal Report Snapshot",
        "Produce an immutable snapshot report of current platform metrics.",
        "Per Governance Rule 25, issued reports are read-only static snapshots and will not change retroactively.",
        () => {
          recordAuditLog("Reports Center", "GENERATE_REPORT_SNAPSHOT", "Issued new static snapshot report.", "Medium");
        }
      );
    });
  }

  /* ---------------- 10. COMMUNICATION ---------------- */
  function renderCommunicationCenter(container) {
    container.innerHTML = `
      <div class="page-header">
        <div>
          <h1 class="page-title">Communication Center</h1>
          <p class="page-subtitle">Broadcast message builder, targeted announcements, and email campaigns</p>
        </div>
      </div>

      <div class="card-table-wrapper" style="padding: 24px;">
        <h3 class="modal-title" style="margin-bottom: 16px;">Compose Broadcast Announcement</h3>
        <div style="display: flex; flex-direction: column; gap: 16px;">
          <div>
            <label style="font-weight: 600; font-size: 13px; display: block; margin-bottom: 6px;">Target Audience</label>
            <select class="form-select" style="width: 100%;">
              <option>All Platform Users (2,140)</option>
              <option>Active Coordinators (62)</option>
              <option>AI Summit Registrants (462)</option>
            </select>
          </div>
          <div>
            <label style="font-weight: 600; font-size: 13px; display: block; margin-bottom: 6px;">Broadcast Subject</label>
            <input type="text" class="form-input" placeholder="e.g. Important Update: Venue Expansion for AI Summit" style="width: 100%;">
          </div>
          <div>
            <label style="font-weight: 600; font-size: 13px; display: block; margin-bottom: 6px;">Message Body</label>
            <textarea class="form-input" rows="5" placeholder="Write announcement details..." style="width: 100%; font-family: inherit;"></textarea>
          </div>
          <div style="display: flex; justify-content: flex-end;">
            <button class="btn btn-primary" id="btn-send-broadcast"><i data-lucide="send"></i> Dispatch Broadcast Message</button>
          </div>
        </div>
      </div>
    `;

    document.getElementById("btn-send-broadcast")?.addEventListener("click", () => {
      showConfirmationModal(
        "Dispatch Broadcast Message",
        "Are you sure you want to send this broadcast to the selected audience segment?",
        "Notifications will be delivered across In-App, Email, and Push channels immediately.",
        () => {
          recordAuditLog("Communication Center", "DISPATCH_BROADCAST", "Dispatched organizational broadcast message.", "Medium");
        }
      );
    });
  }

  /* ---------------- 11. NOTIFICATIONS ---------------- */
  function renderNotificationCenter(container) {
    container.innerHTML = `
      <div class="page-header">
        <div>
          <h1 class="page-title">Notification Center</h1>
          <p class="page-subtitle">System-generated alerts, approval requests, and security notifications</p>
        </div>
      </div>

      <div class="card-table-wrapper">
        <table class="data-table">
          <thead>
            <tr>
              <th>Type</th>
              <th>Notification</th>
              <th>Time</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            ${data.notifications.map(n => `
              <tr>
                <td><span class="badge badge-primary">${n.type.toUpperCase()}</span></td>
                <td>
                  <div style="font-weight: 700;">${n.title}</div>
                  <div style="font-size: 12px; color: var(--text-muted);">${n.message}</div>
                </td>
                <td>${n.time}</td>
                <td><span class="badge ${n.read ? 'badge-secondary' : 'badge-warning'}">${n.read ? 'Read' : 'Unread'}</span></td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    `;
  }

  /* ---------------- 12. AUDIT LOGS ---------------- */
  function renderAuditLogs(container) {
    container.innerHTML = `
      <div class="page-header">
        <div>
          <h1 class="page-title">Audit Logs</h1>
          <p class="page-subtitle">Immutable security ledger capturing every system action (Rule 9 & Rule 23 Enforced)</p>
        </div>
        <button class="btn btn-secondary" id="btn-export-audit"><i data-lucide="download"></i> Export Audit Logs (PDF/CSV)</button>
      </div>

      <div class="card-table-wrapper">
        <div class="card-header-row">
          <div class="card-title">System Action History</div>
          <span class="governance-rule-badge"><i data-lucide="lock"></i> Immutable Ledger (Rule 9)</span>
        </div>
        <table class="data-table">
          <thead>
            <tr>
              <th>Log ID</th>
              <th>Timestamp</th>
              <th>User / Role</th>
              <th>Module</th>
              <th>Action Executed</th>
              <th>Details</th>
              <th>Severity</th>
            </tr>
          </thead>
          <tbody>
            ${data.auditLogs.map(l => `
              <tr>
                <td><strong>${l.id}</strong></td>
                <td>${l.timestamp}</td>
                <td>${l.user}</td>
                <td><span class="badge badge-accent">${l.module}</span></td>
                <td><strong>${l.action}</strong></td>
                <td style="max-width: 300px; font-size: 12px;">${l.details}</td>
                <td><span class="badge ${l.severity === 'High' ? 'badge-error' : 'badge-primary'}">${l.severity}</span></td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    `;
  }

  /* ---------------- 13. AI CONFIG ---------------- */
  function renderAIConfig(container) {
    container.innerHTML = `
      <div class="page-header">
        <div>
          <h1 class="page-title">AI Configuration</h1>
          <p class="page-subtitle">Control platform AI prediction engine toggles and confidence thresholds (Rule 10 Enforced)</p>
        </div>
      </div>

      <div class="card-table-wrapper" style="padding: 24px;">
        <h3 class="modal-title" style="margin-bottom: 16px;">AI Feature Controls</h3>
        <div class="toggle-switch-row">
          <div><div class="switch-label-title">Master AI Insights Engine</div><div class="switch-label-desc">Enable automated predictive analysis across all modules</div></div>
          <label class="switch"><input type="checkbox" checked><span class="slider"></span></label>
        </div>
        <div class="toggle-switch-row">
          <div><div class="switch-label-title">Turnout & Registration Risk Alerts</div><div class="switch-label-desc">Automatically flag under-performing event registrations</div></div>
          <label class="switch"><input type="checkbox" checked><span class="slider"></span></label>
        </div>
        <div class="toggle-switch-row">
          <div><div class="switch-label-title">Coordinator Workload Matcher</div><div class="switch-label-desc">Provide AI coordinator recommendations during assignment</div></div>
          <label class="switch"><input type="checkbox" checked><span class="slider"></span></label>
        </div>
      </div>
    `;
  }

  /* ---------------- 14. DATA SOURCES ---------------- */
  function renderDataSources(container) {
    container.innerHTML = `
      <div class="page-header">
        <div>
          <h1 class="page-title">Data Sources</h1>
          <p class="page-subtitle">Data lineage transparency and external API integration status</p>
        </div>
      </div>

      <div class="grid-4">
        <div class="kpi-card">
          <div class="kpi-header"><span class="kpi-title">Primary DB</span><span class="badge badge-success">Healthy</span></div>
          <div style="font-weight: 700; font-size: 16px; margin-bottom: 4px;">PostgreSQL Enterprise</div>
          <div style="font-size: 12px; color: var(--text-muted);">Sync Latency: 1.2ms</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-header"><span class="kpi-title">SSO Identity Provider</span><span class="badge badge-success">Connected</span></div>
          <div style="font-weight: 700; font-size: 16px; margin-bottom: 4px;">Azure Active Directory</div>
          <div style="font-size: 12px; color: var(--text-muted);">OAuth2 / SAML 2.0</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-header"><span class="kpi-title">AI Knowledge Base</span><span class="badge badge-success">Indexed</span></div>
          <div style="font-weight: 700; font-size: 16px; margin-bottom: 4px;">Vector Embeddings Store</div>
          <div style="font-size: 12px; color: var(--text-muted);">Updated: Today 08:00 AM</div>
        </div>
      </div>
    `;
  }

  /* ---------------- 15. SECURITY ---------------- */
  function renderSecurity(container) {
    container.innerHTML = `
      <div class="page-header">
        <div>
          <h1 class="page-title">Security Controls</h1>
          <p class="page-subtitle">Platform authentication rules, IP allowlists, and backup management</p>
        </div>
        <button class="btn btn-primary" id="btn-save-security"><i data-lucide="shield"></i> Save Security Settings</button>
      </div>

      <div class="card-table-wrapper" style="padding: 24px;">
        <h3 class="modal-title" style="margin-bottom: 16px;">Authentication & Session Policies</h3>
        <div class="toggle-switch-row">
          <div><div class="switch-label-title">Enforce Two-Factor Authentication (2FA)</div><div class="switch-label-desc">Mandatory TOTP authenticator requirement for all Admin accounts</div></div>
          <label class="switch"><input type="checkbox" checked><span class="slider"></span></label>
        </div>
        <div class="toggle-switch-row">
          <div><div class="switch-label-title">IP Range Access Allowlist</div><div class="switch-label-desc">Restrict admin dashboard logins to corporate CIDR blocks</div></div>
          <label class="switch"><input type="checkbox" checked><span class="slider"></span></label>
        </div>
      </div>
    `;

    document.getElementById("btn-save-security")?.addEventListener("click", () => {
      showConfirmationModal(
        "Update Platform Security Policy",
        "Save and enforce updated 2FA and IP security rules.",
        "Security configuration changes take effect immediately across all active sessions.",
        () => {
          recordAuditLog("Security Controls", "UPDATE_SECURITY_POLICY", "Updated global 2FA and IP security settings.", "High");
        }
      );
    });
  }

  /* ---------------- 16. PROFILE ---------------- */
  function renderAdminProfile(container) {
    const u = data.currentUser;
    container.innerHTML = `
      <div class="page-header">
        <div>
          <h1 class="page-title">Admin Profile</h1>
          <p class="page-subtitle">Personal information, role permissions overview, and personal activity log</p>
        </div>
      </div>

      <div class="card-table-wrapper" style="padding: 24px;">
        <div style="display: flex; gap: 24px; align-items: center; margin-bottom: 24px;">
          <img src="${u.avatar}" style="width: 80px; height: 80px; border-radius: 50%; object-fit: cover; border: 3px solid var(--color-primary);">
          <div>
            <h2 style="font-size: 20px; font-weight: 800;">${u.name}</h2>
            <div style="font-size: 13px; color: var(--text-muted);">${u.role} • ${u.department}</div>
            <div style="font-size: 12px; color: var(--text-light); margin-top: 4px;">Admin Since: ${u.adminSince}</div>
          </div>
        </div>

        <p style="font-size: 14px; color: var(--text-muted); line-height: 1.6; margin-bottom: 20px;">${u.bio}</p>

        <h3 class="modal-title" style="font-size: 15px; margin-bottom: 12px;">Assigned Platform Skills & Specializations</h3>
        <div style="display: flex; gap: 8px; flex-wrap: wrap;">
          ${u.skills.map(s => `<span class="badge badge-primary">${s}</span>`).join('')}
        </div>
      </div>
    `;
  }

  /* ---------------- 17. SETTINGS ---------------- */
  function renderPlatformSettings(container) {
    container.innerHTML = `
      <div class="page-header">
        <div>
          <h1 class="page-title">Platform Settings</h1>
          <p class="page-subtitle">Global organization defaults, branding tokens, and SMTP email settings (Rule 26)</p>
        </div>
        <button class="btn btn-primary" id="btn-save-settings"><i data-lucide="save"></i> Save Platform Settings</button>
      </div>

      <div class="card-table-wrapper" style="padding: 24px;">
        <h3 class="modal-title" style="margin-bottom: 16px;">Organization Identity</h3>
        <div style="display: flex; flex-direction: column; gap: 16px;">
          <div>
            <label style="font-weight: 600; font-size: 13px; display: block; margin-bottom: 6px;">Organization Name</label>
            <input type="text" class="form-input" value="HEXA Events Enterprise" style="width: 100%;">
          </div>
          <div>
            <label style="font-weight: 600; font-size: 13px; display: block; margin-bottom: 6px;">Support Contact Email</label>
            <input type="text" class="form-input" value="support@hexaevents.com" style="width: 100%;">
          </div>
        </div>
      </div>
    `;

    document.getElementById("btn-save-settings")?.addEventListener("click", () => {
      showConfirmationModal(
        "Save Platform Settings",
        "Apply forward-only platform configuration changes.",
        "Per Governance Rule 26, settings changes apply forward to future events by default.",
        () => {
          recordAuditLog("Platform Settings", "UPDATE_PLATFORM_SETTINGS", "Saved global organization settings.", "Medium");
        }
      );
    });
  }

  // Theme Toggle Handler
  document.getElementById("theme-toggle-btn")?.addEventListener("click", () => {
    const html = document.documentElement;
    const current = html.getAttribute("data-theme");
    const next = current === "dark" ? "light" : "dark";
    html.setAttribute("data-theme", next);
    const icon = document.getElementById("theme-icon");
    if (icon) icon.setAttribute("data-lucide", next === "dark" ? "sun" : "moon");
    if (window.lucide) window.lucide.createIcons();
    showToast(`Switched to ${next} theme mode.`);
  });

  // Notifications Button Listener
  document.getElementById("notifications-btn")?.addEventListener("click", () => {
    switchModule("notifications");
  });

  // Global Search Listener
  document.getElementById("global-search")?.addEventListener("keyup", (e) => {
    if (e.key === "Enter") {
      const q = e.target.value.toLowerCase().trim();
      if (q) {
        showToast(`Searching across events, users, and audit logs for "${q}"...`);
      }
    }
  });

  window.HEXA_APP = {
    downloadReport: (filename) => {
      showToast(`Downloading static report snapshot: ${filename}`);
      recordAuditLog("Reports Center", "DOWNLOAD_REPORT", `Downloaded formal report snapshot ${filename}`, "Low");
    }
  };

  // Initial Load - Dashboard View
  switchModule("dashboard");
});
