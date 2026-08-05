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
  async function recordAuditLog(moduleName, actionType, details, severity = "Medium") {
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
    
    if (USE_API) {
      try {
        await fetch(`${API_URL}/api/audit-logs`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(newLog)
        });
      } catch (e) {
        console.error("Failed to POST audit log to backend server:", e);
      }
    } else {
      data.auditLogs.unshift(newLog);
    }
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
  async function switchModule(moduleId) {
    activeModule = moduleId;
    
    // Sync data from Flask backend API if available
    await syncDataFromAPI();
    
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
          <div class="kpi-header"><span class="kpi-title">Submission Rate</span><div class="kpi-icon"><i data-lucide="file-check"></i></div></div>
          <div class="kpi-value" style="color: var(--color-primary);">${data.stats.submissionRate || '82.5%'}</div>
          <div class="kpi-trend trend-up"><i data-lucide="trending-up" style="width:12px;"></i> Avg across Hackathons</div>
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

    const searchInput = document.getElementById("user-search");
    const roleSelect = document.getElementById("user-role-filter");
    const tbody = document.getElementById("users-table-body");

    function applyUserFilter() {
      const q = searchInput.value.toLowerCase().trim();
      const role = roleSelect.value;

      const filtered = data.users.filter(u => {
        const matchesSearch = u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q) || u.id.toLowerCase().includes(q);
        const matchesRole = !role || u.role === role;
        return matchesSearch && matchesRole;
      });

      tbody.innerHTML = filtered.map(u => `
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
      `).join('');
      
      bindUserDeactivateButtons();
    }

    function bindUserDeactivateButtons() {
      tbody.querySelectorAll(".btn-deactivate-user").forEach(btn => {
        btn.onclick = (e) => {
          const id = e.target.dataset.id;
          const name = e.target.dataset.name;
          showConfirmationModal(
            `Deactivate Account: ${name}`,
            `Are you sure you want to deactivate ${name}'s platform access?`,
            "Per Governance Rule 17, historical records remain intact, but the user is blocked from logging in.",
            async () => {
              const user = data.users.find(u => u.id === id);
              if (user) {
                const nextStatus = user.status === "Active" ? "Inactive" : "Active";
                if (USE_API) {
                  try {
                    const res = await fetch(`${API_URL}/api/users/${id}`, {
                      method: "PATCH",
                      headers: { "Content-Type": "application/json" },
                      body: JSON.stringify({ status: nextStatus })
                    });
                    if (res.ok) {
                      user.status = nextStatus;
                      await recordAuditLog("User Management", "DEACTIVATE_USER", `Toggled user status for ${name} (${id}) to ${nextStatus} via API`, "High");
                      applyUserFilter();
                    } else {
                      showToast("Error updating user status on backend.", "error");
                    }
                  } catch (err) {
                    showToast("Connection to Flask API failed.", "error");
                  }
                } else {
                  user.status = nextStatus;
                  recordAuditLog("User Management", "DEACTIVATE_USER", `Toggled user status for ${name} (${id}) to ${user.status}`, "High");
                  applyUserFilter();
                }
              }
            },
            true
          );
        };
      });
    }

    searchInput?.addEventListener("input", applyUserFilter);
    roleSelect?.addEventListener("change", applyUserFilter);
    bindUserDeactivateButtons();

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

    document.getElementById("btn-export-users")?.addEventListener("click", () => {
      let csvContent = "data:text/csv;charset=utf-8,";
      csvContent += "Employee ID,Name,Email,Role,Department,Status,Last Login,Joined\n";
      data.users.forEach(u => {
        const row = `"${u.id}","${u.name}","${u.email}","${u.role}","${u.department}","${u.status}","${u.lastLogin}","${u.joined}"`;
        csvContent += row + "\n";
      });
      const encodedUri = encodeURI(csvContent);
      const link = document.createElement("a");
      link.setAttribute("href", encodedUri);
      link.setAttribute("download", "HEXA_Employee_Directory.csv");
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      
      showToast("Directory database snapshot successfully exported to CSV.");
      recordAuditLog("User Management", "EXPORT_USER_DIRECTORY", "Exported employee directory directory_snapshot.csv", "Low");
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
        ${data.events.map(e => {
          const showSubBtn = e.submissionsEnabled;
          return `
            <div class="kpi-card" style="min-height: 235px; display: flex; flex-direction: column; justify-content: space-between;">
              <div>
                <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 8px;">
                  <span class="badge badge-accent">${e.category}</span>
                  <span class="badge ${e.status === 'Published' ? 'badge-success' : e.status === 'Draft' ? 'badge-warning' : 'badge-primary'}">${e.status}</span>
                </div>
                <h3 style="font-size: 15px; font-weight: 700; margin-bottom: 6px;">${e.title}</h3>
                <p style="font-size: 12px; color: var(--text-muted); margin-bottom: 8px;"><i data-lucide="calendar" style="width: 12px;"></i> ${e.date} • ${e.venue}</p>
                ${e.submissionsEnabled && e.submissionDeadline ? `<p style="font-size: 11px; color: var(--color-error); margin-bottom: 12px; font-weight: 600;"><i data-lucide="clock" style="width:11px;"></i> Cutoff: ${e.submissionDeadline.replace("T", " ")}</p>` : ''}
              </div>
              <div>
                <div style="font-size: 12px; margin-bottom: 6px; color: var(--text-muted);">Coordinator: <strong>${e.coordinator.name}</strong></div>
                <div class="progress-bar-container" style="margin-bottom: 14px;">
                  <div class="progress-track"><div class="progress-fill" style="width: ${Math.min(100, (e.registered/e.capacity)*100)}%;"></div></div>
                  <span class="progress-text">${e.registered}/${e.capacity}</span>
                </div>
                <div style="display: flex; gap: 4px; flex-wrap: wrap;">
                  <button class="btn btn-secondary btn-edit-setup" data-id="${e.id}" style="flex:1; padding: 6px; font-size: 11px;">Edit</button>
                  ${showSubBtn ? `<button class="btn btn-primary btn-view-subs" data-id="${e.id}" style="flex:1; padding: 6px; font-size: 11px; font-weight: 700;">Submissions</button>` : ''}
                  <button class="btn btn-danger btn-soft-archive" data-id="${e.id}" data-title="${e.title}" style="flex:1.2; padding: 6px; font-size: 11px;">Archive</button>
                </div>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    `;

    document.getElementById("btn-create-event")?.addEventListener("click", () => {
      openEventFormModal();
    });

    container.querySelectorAll(".btn-edit-setup").forEach(btn => {
      btn.addEventListener("click", (e) => {
        const id = e.currentTarget.dataset.id;
        const event = data.events.find(evt => evt.id === id);
        if (event) openEventFormModal(event);
      });
    });

    container.querySelectorAll(".btn-view-subs").forEach(btn => {
      btn.addEventListener("click", (e) => {
        const id = e.currentTarget.dataset.id;
        openSubmissionsModal(id);
      });
    });

    container.querySelectorAll(".btn-soft-archive").forEach(btn => {
      btn.addEventListener("click", (e) => {
        const id = e.currentTarget.dataset.id;
        const title = e.currentTarget.dataset.title;
        showConfirmationModal(
          `Archive Event: ${title}`,
          `Are you sure you want to soft-archive "${title}"?`,
          "Per Governance Rule 7, hard permanent deletion is blocked. The event will remain discoverable in historical audit reports.",
          () => {
            const evtIndex = data.events.findIndex(evt => evt.id === id);
            if (evtIndex !== -1) {
              data.events[evtIndex].status = "Archived";
              recordAuditLog("Event Management", "ARCHIVE_EVENT", `Soft-archived event "${title}" per Rule 7.`, "High");
              showToast(`Event "${title}" moved to archive store.`);
              renderEventManagement(container);
            }
          },
          true
        );
      });
    });

    if (window.lucide) window.lucide.createIcons();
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

    document.getElementById("btn-add-coordinator")?.addEventListener("click", () => {
      const name = prompt("Enter Coordinator Name:");
      if (!name) return;
      const email = prompt("Enter Corporate Email:");
      if (!email || !email.endsWith("@hexaevents.com")) {
        showToast("Error: Email must be a valid @hexaevents.com address.", "error");
        return;
      }
      const department = prompt("Enter Department (e.g., Cloud Operations):", "Platform Engineering");
      if (!department) return;

      const newCoord = {
        id: `COORD-${Math.floor(10 + Math.random() * 90)}`,
        name,
        email,
        avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=100",
        department,
        eventsAssigned: 0,
        maxEvents: 3,
        ssoEnabled: true,
        status: "Active",
        approvalStatus: "Verified",
        performanceScore: 100,
        npsScore: "+0",
        avgResponseTime: "1.0 hrs"
      };

      data.coordinators.push(newCoord);
      recordAuditLog("Coordinator Assignment", "ADD_COORDINATOR", `Added new coordinator ${name} (${email}) to the pool.`, "Medium");
      showToast(`Coordinator ${name} added successfully!`);
      renderCoordinators(container);
    });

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

    document.getElementById("btn-export-audit")?.addEventListener("click", () => {
      let csvContent = "data:text/csv;charset=utf-8,";
      csvContent += "Log ID,Timestamp,User,Module,Action,Details,Severity\n";
      data.auditLogs.forEach(l => {
        const row = `"${l.id}","${l.timestamp}","${l.user}","${l.module}","${l.action}","${l.details}","${l.severity}"`;
        csvContent += row + "\n";
      });
      const encodedUri = encodeURI(csvContent);
      const link = document.createElement("a");
      link.setAttribute("href", encodedUri);
      link.setAttribute("download", "HEXA_Audit_Logs.csv");
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      showToast("Security audit ledger successfully exported to CSV.");
      recordAuditLog("Audit Logs", "EXPORT_AUDIT_LOGS", "Exported system audit logs to CSV file.", "Low");
    });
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

  // API Client Configuration
  let USE_API = false;
  const API_URL = "http://localhost:5000";

  // Check if Flask Backend is active
  async function pingBackend() {
    try {
      const res = await fetch(`${API_URL}/api/ping`);
      if (res.ok) {
        const info = await res.json();
        USE_API = true;
        console.log(`Live API Connected. Backend running in [${info.databaseMode}] mode.`);
      }
    } catch (e) {
      USE_API = false;
      console.log("Flask backend not detected. Operating in simulated client-side sandbox mode.");
    }
  }

  // Pull latest records from Flask database
  async function syncDataFromAPI() {
    if (!USE_API) return;
    try {
      const statsRes = await fetch(`${API_URL}/api/stats`);
      const eventsRes = await fetch(`${API_URL}/api/events`);
      const usersRes = await fetch(`${API_URL}/api/users`);
      const coordinatorsRes = await fetch(`${API_URL}/api/coordinators`);
      const logsRes = await fetch(`${API_URL}/api/audit-logs`);

      if (statsRes.ok) data.stats = (await statsRes.json()).data;
      if (eventsRes.ok) data.events = (await eventsRes.json()).data;
      if (usersRes.ok) data.users = (await usersRes.json()).data;
      if (coordinatorsRes.ok) data.coordinators = (await coordinatorsRes.json()).data;
      if (logsRes.ok) data.auditLogs = (await logsRes.json()).data;
    } catch (e) {
      console.error("Error syncing dynamic records from Flask backend:", e);
    }
  }

  // Logout Listener
  document.getElementById("logout-btn")?.addEventListener("click", () => {
    showConfirmationModal(
      "Confirm Portal Log Out",
      "Are you sure you wish to log out from the HEXA Events administrative session?",
      "Active JWT token storage will be cleared immediately.",
      () => {
        sessionStorage.removeItem("hexa_auth_token");
        sessionStorage.removeItem("hexa_auth_email");
        showToast("Logged out successfully. Secure session terminated.", "info");
        checkAuth();
      }
    );
  });

  // Auth state verification
  function checkAuth() {
    const token = sessionStorage.getItem("hexa_auth_token");
    const email = sessionStorage.getItem("hexa_auth_email");
    if (!token || !email) {
      document.getElementById("login-page").style.display = "flex";
      document.getElementById("app-root").style.display = "none";
      initLoginForm();
      return false;
    }
    
    // User is logged in. Override currentUser details based on directory if match is found
    const loggedInUser = data.users.find(u => u.email === email);
    if (loggedInUser) {
      data.currentUser.name = loggedInUser.name;
      data.currentUser.role = loggedInUser.role === "HR / Manager" ? "HR Manager" : loggedInUser.role;
      data.currentUser.email = loggedInUser.email;
      data.currentUser.department = loggedInUser.department;
    }

    // Update Header Pill
    document.getElementById("header-user-name").textContent = data.currentUser.name;
    document.getElementById("header-user-role").textContent = data.currentUser.role;
    
    // Set avatar if present
    const headerAvatar = document.getElementById("header-user-avatar");
    if (headerAvatar && loggedInUser && loggedInUser.avatar) {
      headerAvatar.src = loggedInUser.avatar;
    } else if (headerAvatar && loggedInUser) {
      headerAvatar.src = "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150";
    }

    document.getElementById("login-page").style.display = "none";
    document.getElementById("app-root").style.display = "flex";
    return true;
  }

  // Bind Login Forms and SSO Callbacks
  let loginListenersBound = false;
  function initLoginForm() {
    if (loginListenersBound) return;
    loginListenersBound = true;

    const tabJwt = document.getElementById("tab-jwt");
    const tabSso = document.getElementById("tab-sso");
    const formJwt = document.getElementById("jwt-form");
    const formSso = document.getElementById("sso-form");
    const loadingOverlay = document.getElementById("login-loading");
    const spinnerText = document.getElementById("spinner-text");

    tabJwt?.addEventListener("click", () => {
      tabJwt.classList.add("active");
      tabSso.classList.remove("active");
      formJwt.classList.add("active");
      formSso.classList.remove("active");
    });

    tabSso?.addEventListener("click", () => {
      tabSso.classList.add("active");
      tabJwt.classList.remove("active");
      formSso.classList.add("active");
      formJwt.classList.remove("active");
    });

    // JWT Submit
    formJwt?.addEventListener("submit", async (e) => {
      e.preventDefault();
      const email = document.getElementById("jwt-email").value.trim();
      const password = document.getElementById("jwt-password").value.trim();

      if (USE_API) {
        loadingOverlay.classList.add("active");
        spinnerText.textContent = "Verifying JWT credentials with Flask server...";
        try {
          const res = await fetch(`${API_URL}/api/auth/login`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, password })
          });
          const result = await res.json();
          loadingOverlay.classList.remove("active");
          if (result.success) {
            sessionStorage.setItem("hexa_auth_token", result.token);
            sessionStorage.setItem("hexa_auth_email", email);
            showToast(`Welcome back, ${result.user.name}! Authenticated successfully via API.`, "success");
            
            await syncDataFromAPI();
            if (checkAuth()) {
              switchModule("dashboard");
            }
          } else {
            showToast(result.message || "Authentication failed. Check inputs.", "error");
          }
        } catch (err) {
          loadingOverlay.classList.remove("active");
          showToast("Failed to connect to backend login API.", "error");
        }
      } else {
        const user = data.users.find(u => u.email === email);
        if (user && user.password === password) {
          loadingOverlay.classList.add("active");
          spinnerText.textContent = "Verifying JWT token & security policies...";
          
          setTimeout(() => {
            sessionStorage.setItem("hexa_auth_token", "simulated_jwt_token_" + Math.random().toString(36).substr(2));
            sessionStorage.setItem("hexa_auth_email", email);
            loadingOverlay.classList.remove("active");
            showToast(`Welcome back, ${user.name}! Authenticated successfully via JWT (Sandbox).`, "success");
            
            if (checkAuth()) {
              switchModule("dashboard");
            }
          }, 1000);
        } else {
          showToast("Invalid corporate email or password. Please try again.", "error");
        }
      }
    });

    // SSO Submit
    formSso?.addEventListener("submit", async (e) => {
      e.preventDefault();
      const email = document.getElementById("sso-email").value.trim();

      if (!email.endsWith("@hexaevents.com")) {
        showToast("Access restricted: Please enter an email ending with @hexaevents.com", "warning");
        return;
      }

      if (USE_API) {
        loadingOverlay.classList.add("active");
        spinnerText.textContent = "Redirecting to corporate Azure AD Single Sign-On IDP...";
        try {
          const res = await fetch(`${API_URL}/api/auth/login`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, sso: true })
          });
          const result = await res.json();
          loadingOverlay.classList.remove("active");
          if (result.success) {
            sessionStorage.setItem("hexa_auth_token", result.token);
            sessionStorage.setItem("hexa_auth_email", email);
            showToast(`Successfully logged in via Azure AD SSO ID: ${email}.`, "success");
            
            await syncDataFromAPI();
            if (checkAuth()) {
              switchModule("dashboard");
            }
          } else {
            showToast(result.message || "SSO verification error.", "error");
          }
        } catch (err) {
          loadingOverlay.classList.remove("active");
          showToast("Connection to backend SSO OAuth portal failed.", "error");
        }
      } else {
        let user = data.users.find(u => u.email === email);
        if (!user) {
          const parts = email.split("@")[0].split(".");
          const firstName = parts[0].charAt(0).toUpperCase() + parts[0].slice(1);
          const lastName = parts[1] ? parts[1].charAt(0).toUpperCase() + parts[1].slice(1) : "Staff";
          user = {
            id: "USR-" + Math.floor(1000 + Math.random()*9000),
            name: `${firstName} ${lastName}`,
            email: email,
            role: "Participant",
            password: "user123",
            department: "Operations",
            status: "Active",
            lastLogin: "Just now",
            sso: "SSO Verified",
            joined: new Date().toISOString().split('T')[0]
          };
          data.users.push(user);
        }

        loadingOverlay.classList.add("active");
        spinnerText.textContent = "Redirecting to organization SSO login portal (Azure AD)...";
        
        setTimeout(() => {
          spinnerText.textContent = "SSO authorized! Exchanging authorization codes...";
          setTimeout(() => {
            sessionStorage.setItem("hexa_auth_token", "simulated_sso_token_" + Math.random().toString(36).substr(2));
            sessionStorage.setItem("hexa_auth_email", email);
            loadingOverlay.classList.remove("active");
            showToast(`Successfully logged in via Single Sign-On (${email}) (Sandbox).`, "success");
            
            if (checkAuth()) {
              switchModule("dashboard");
            }
          }, 800);
        }, 1000);
      }
    });
  }

  // Populate Coordinator Dropdown in Event Modal
  function populateCoordinatorDropdown() {
    const coordDropdown = document.getElementById("event-field-coordinator");
    if (!coordDropdown) return;
    coordDropdown.innerHTML = "";
    data.coordinators.forEach(c => {
      const option = document.createElement("option");
      option.value = c.name;
      option.textContent = `${c.name} (${c.department})`;
      coordDropdown.appendChild(option);
    });
  }

  // Open Event Creation/Editing Form Modal
  function openEventFormModal(event = null) {
    populateCoordinatorDropdown();
    const modal = document.getElementById("event-form-modal");
    const form = document.getElementById("event-edit-form");
    const modalTitle = document.getElementById("event-modal-title");
    
    const fieldId = document.getElementById("event-field-id");
    const fieldTitle = document.getElementById("event-field-title");
    const fieldCategory = document.getElementById("event-field-category");
    const fieldVenue = document.getElementById("event-field-venue");
    const fieldCapacity = document.getElementById("event-field-capacity");
    const fieldDate = document.getElementById("event-field-date");
    const fieldTime = document.getElementById("event-field-time");
    const fieldCoordinator = document.getElementById("event-field-coordinator");
    const fieldStatus = document.getElementById("event-field-status");
    const fieldDesc = document.getElementById("event-field-desc");
    const fieldSubsEnabled = document.getElementById("event-field-subs-enabled");
    const fieldSubsDeadline = document.getElementById("event-field-subs-deadline");
    const fieldSubGithub = document.getElementById("event-field-sub-github");
    const fieldSubDrive = document.getElementById("event-field-sub-drive");
    const subsPanel = document.getElementById("submission-config-panel");

    form.reset();
    subsPanel.style.display = "none";

    if (event) {
      modalTitle.textContent = `Edit Event Setup: ${event.title}`;
      fieldId.value = event.id;
      fieldTitle.value = event.title;
      fieldCategory.value = event.category;
      fieldVenue.value = event.venue;
      fieldCapacity.value = event.capacity;
      fieldDate.value = event.date;
      fieldTime.value = event.time;
      fieldCoordinator.value = event.coordinator.name;
      fieldStatus.value = event.status;
      fieldDesc.value = event.description || "";
      
      if (event.submissionsEnabled) {
        fieldSubsEnabled.checked = true;
        subsPanel.style.display = "flex";
        fieldSubsDeadline.value = event.submissionDeadline || "";
        fieldSubGithub.checked = event.submissionConfig?.githubOptional ?? true;
        fieldSubDrive.checked = event.submissionConfig?.googleDriveOptional ?? true;
      } else {
        fieldSubsEnabled.checked = false;
      }
    } else {
      modalTitle.textContent = "Create Platform Event";
      fieldId.value = "";
      fieldSubsEnabled.checked = false;
      fieldCapacity.value = 100;
    }

    modal.classList.add("active");
  }

  // Bind Event Modal listeners once at startup
  let eventModalListenersBound = false;
  function bindEventModalListeners() {
    if (eventModalListenersBound) return;
    eventModalListenersBound = true;

    const modal = document.getElementById("event-form-modal");
    const closeBtn = document.getElementById("event-modal-close");
    const cancelBtn = document.getElementById("event-modal-cancel");
    const form = document.getElementById("event-edit-form");
    const fieldCategory = document.getElementById("event-field-category");
    const fieldSubsEnabled = document.getElementById("event-field-subs-enabled");
    const subsPanel = document.getElementById("submission-config-panel");

    closeBtn?.addEventListener("click", () => modal.classList.remove("active"));
    cancelBtn?.addEventListener("click", () => modal.classList.remove("active"));

    // Submissions Enabled toggle
    fieldSubsEnabled?.addEventListener("change", () => {
      subsPanel.style.display = fieldSubsEnabled.checked ? "flex" : "none";
    });

    // Auto-enable submissions for Engineering/Hackathon
    fieldCategory?.addEventListener("change", () => {
      if (fieldCategory.value === "Engineering") {
        fieldSubsEnabled.checked = true;
        subsPanel.style.display = "flex";
      }
    });

    // Form submit
    form?.addEventListener("submit", async (e) => {
      e.preventDefault();
      
      const id = document.getElementById("event-field-id").value;
      const title = document.getElementById("event-field-title").value.trim();
      const category = document.getElementById("event-field-category").value;
      const venue = document.getElementById("event-field-venue").value.trim();
      const capacity = parseInt(document.getElementById("event-field-capacity").value);
      const date = document.getElementById("event-field-date").value;
      const time = document.getElementById("event-field-time").value.trim();
      const coordName = document.getElementById("event-field-coordinator").value;
      const status = document.getElementById("event-field-status").value;
      const desc = document.getElementById("event-field-desc").value.trim();
      
      const subsEnabled = fieldSubsEnabled.checked;
      const subsDeadline = document.getElementById("event-field-subs-deadline").value;
      const subGithub = document.getElementById("event-field-sub-github").checked;
      const subDrive = document.getElementById("event-field-sub-drive").checked;

      // Hard Validation Check: Hackathons (Engineering category) set to Published status require a submission deadline
      if (category === "Engineering" && status === "Published" && (!subsEnabled || !subsDeadline)) {
        showToast("Validation Error: Hackathon events must have participant submissions enabled and a submission cutoff deadline set before they can be published.", "warning");
        return;
      }

      const coordObj = data.coordinators.find(c => c.name === coordName) || { name: coordName, email: "", avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100" };

      // Prepare target object
      const eventObj = {
        id: id || `EVT-${Math.floor(106 + Math.random() * 100)}`,
        title, category, venue, capacity, date, time, status, description: desc,
        registered: id ? (data.events.find(evt => evt.id === id)?.registered || 0) : 0,
        waitlist: id ? (data.events.find(evt => evt.id === id)?.waitlist || 0) : 0,
        approvalStatus: "Approved",
        coordinator: { name: coordObj.name, email: coordObj.email, avatar: coordObj.avatar },
        organizers: id ? (data.events.find(evt => evt.id === id)?.organizers || [data.currentUser.name]) : [data.currentUser.name],
        turnoutForecast: "90%",
        budget: "$10,000",
        certificateEnabled: true,
        waitlistEnabled: true,
        submissionsEnabled: subsEnabled,
        submissionDeadline: subsEnabled ? subsDeadline : "",
        submissionConfig: subsEnabled ? { githubOptional: subGithub, googleDriveOptional: subDrive, fileMandatory: true } : { githubOptional: false, googleDriveOptional: false, fileMandatory: false },
        submissions: id ? (data.events.find(evt => evt.id === id)?.submissions || []) : []
      };

      if (USE_API) {
        try {
          const method = id ? "PUT" : "POST";
          const url = id ? `${API_URL}/api/events/${id}` : `${API_URL}/api/events`;

          const res = await fetch(url, {
            method,
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(eventObj)
          });

          if (res.ok) {
            await recordAuditLog("Event Management", id ? "UPDATE_EVENT_SETUP" : "CREATE_EVENT", id ? `Updated details for event "${title}" (${id}) in database.` : `Created new event "${title}" with ID ${eventObj.id} in database.`, "Medium");
            showToast(`Event "${title}" saved successfully to database!`);
          } else {
            showToast("Failed to save event parameters to API.", "error");
            return;
          }
        } catch (err) {
          showToast("API connection error while saving event.", "error");
          return;
        }
      } else {
        // Sandbox Local Memory Save
        if (id) {
          const evtIndex = data.events.findIndex(evt => evt.id === id);
          if (evtIndex !== -1) {
            data.events[evtIndex] = eventObj;
            recordAuditLog("Event Management", "UPDATE_EVENT_SETUP", `Updated details for event "${title}" (${id}).`, "Medium");
            showToast(`Event "${title}" updated successfully!`);
          }
        } else {
          data.events.push(eventObj);
          recordAuditLog("Event Management", "CREATE_EVENT", `Created new event "${title}" with ID ${eventObj.id}.`, "Medium");
          showToast(`New event "${title}" created successfully!`);
        }
      }

      modal.classList.remove("active");
      
      // Refresh the active view
      const canvas = document.getElementById("content-canvas");
      if (canvas && activeModule === "events") {
        renderEventManagement(canvas);
      }
    });
  }

  // Open Submissions Modal
  function openSubmissionsModal(eventId) {
    const event = data.events.find(evt => evt.id === eventId);
    if (!event) return;

    const modal = document.getElementById("event-submissions-modal");
    const mTitle = document.getElementById("submissions-modal-title");
    const mSubtitle = document.getElementById("submissions-modal-subtitle");
    
    mTitle.textContent = `Participant Submissions: ${event.title}`;
    mSubtitle.textContent = `Cutoff Deadline: ${event.submissionDeadline ? event.submissionDeadline.replace("T", " ") : "Not Configured"}`;
    
    // Update Stats
    document.getElementById("sub-stat-registered").textContent = event.registered;
    document.getElementById("sub-stat-count").textContent = event.submissions ? event.submissions.length : 0;
    
    const rate = event.registered > 0 ? ((event.submissions.length / event.registered) * 100).toFixed(1) + "%" : "0%";
    const rateEl = document.getElementById("sub-stat-rate");
    rateEl.textContent = rate;

    // Render Table
    renderSubmissionsTable(event);
    
    modal.classList.add("active");
  }

  function renderSubmissionsTable(event) {
    const tableBody = document.getElementById("submissions-table-body");
    const doneBtn = document.getElementById("submissions-modal-done");
    const closeBtn = document.getElementById("submissions-modal-close");
    const modal = document.getElementById("event-submissions-modal");
    
    // Setup generic close listeners
    const closeAction = () => modal.classList.remove("active");
    doneBtn.onclick = closeAction;
    closeBtn.onclick = closeAction;

    if (!event.submissions || event.submissions.length === 0) {
      tableBody.innerHTML = `
        <tr>
          <td colspan="7" style="text-align: center; color: var(--text-muted); padding: 24px;">
            <i data-lucide="info" style="width: 20px; height: 20px; display: inline-block; vertical-align: middle; margin-right: 6px;"></i>
            No submissions have been uploaded for this event yet.
          </td>
        </tr>
      `;
      if (window.lucide) window.lucide.createIcons();
      return;
    }

    tableBody.innerHTML = event.submissions.map(sub => {
      const githubCell = sub.githubLink 
        ? `<a href="${sub.githubLink}" target="_blank" class="badge badge-accent" style="display:inline-flex; align-items:center; gap:4px; text-decoration:none;"><i data-lucide="github" style="width:11px;"></i> Code Repo</a>` 
        : `<span style="color:var(--text-light); font-size:11px;">Not provided</span>`;
        
      const driveCell = sub.googleDriveLink 
        ? `<a href="${sub.googleDriveLink}" target="_blank" class="badge badge-primary" style="display:inline-flex; align-items:center; gap:4px; text-decoration:none;"><i data-lucide="external-link" style="width:11px;"></i> Assets Drive</a>` 
        : `<span style="color:var(--text-light); font-size:11px;">Not provided</span>`;
        
      const statusClass = sub.status === 'Approved' ? 'badge-success' : sub.status === 'Flagged' ? 'badge-error' : 'badge-warning';

      return `
        <tr>
          <td>
            <div style="font-weight: 600;">${sub.participantName}</div>
            <div style="font-size: 11px; color: var(--text-muted);">${sub.participantEmail}</div>
          </td>
          <td><span style="font-family: 'JetBrains Mono', monospace; font-size:11px;">${sub.submittedAt}</span></td>
          <td>${githubCell}</td>
          <td>${driveCell}</td>
          <td>
            <div style="font-weight: 600; display:flex; align-items:center; gap:4px; font-size:12px;">
              <i data-lucide="file-text" style="width:13px; color:var(--color-primary);"></i> ${sub.fileName}
            </div>
            <div style="font-size: 10px; color: var(--text-muted); padding-left: 17px;">File size: ${sub.fileSize}</div>
          </td>
          <td><span class="badge ${statusClass}">${sub.status}</span></td>
          <td>
            <div style="display: flex; gap: 4px;">
              ${sub.status !== 'Approved' ? `<button class="btn btn-secondary btn-sub-approve" data-id="${sub.id}" style="padding: 4px 6px; font-size: 10px;">Approve</button>` : ''}
              ${sub.status !== 'Flagged' ? `<button class="btn btn-warning btn-sub-flag" data-id="${sub.id}" style="padding: 4px 6px; font-size: 10px;">Flag</button>` : ''}
              <button class="btn btn-danger btn-sub-delete" data-id="${sub.id}" style="padding: 4px 6px; font-size: 10px;"><i data-lucide="trash-2" style="width:11px; height:11px;"></i></button>
            </div>
          </td>
        </tr>
      `;
    }).join("");

    if (window.lucide) window.lucide.createIcons();

    // Bind sub-table action listeners
    tableBody.querySelectorAll(".btn-sub-approve").forEach(btn => {
      btn.onclick = async (e) => {
        const subId = e.target.dataset.id;
        const sub = event.submissions.find(s => s.id === subId);
        if (sub) {
          if (USE_API) {
            try {
              const res = await fetch(`${API_URL}/api/events/${event.id}/submissions/${subId}`, {
                method: "PATCH",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ status: "Approved" })
              });
              if (!res.ok) {
                showToast("Failed to approve submission status on backend API.", "error");
                return;
              }
            } catch (err) {
              showToast("API connection error during approval.", "error");
              return;
            }
          }
          sub.status = "Approved";
          await recordAuditLog("Submissions Moderation", "APPROVE_SUBMISSION", `Approved submission artifact ${sub.fileName} submitted by ${sub.participantName} for event ${event.title}.`, "Low");
          showToast(`Approved ${sub.participantName}'s project submission.`);
          renderSubmissionsTable(event);
        }
      };
    });

    tableBody.querySelectorAll(".btn-sub-flag").forEach(btn => {
      btn.onclick = async (e) => {
        const subId = e.target.dataset.id;
        const sub = event.submissions.find(s => s.id === subId);
        if (sub) {
          if (USE_API) {
            try {
              const res = await fetch(`${API_URL}/api/events/${event.id}/submissions/${subId}`, {
                method: "PATCH",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ status: "Flagged" })
              });
              if (!res.ok) {
                showToast("Failed to flag submission status on backend API.", "error");
                return;
              }
            } catch (err) {
              showToast("API connection error during flagging.", "error");
              return;
            }
          }
          sub.status = "Flagged";
          await recordAuditLog("Submissions Moderation", "FLAG_INAPPROPRIATE_CONTENT", `Security warning: flagged user upload ${sub.fileName} (size ${sub.fileSize}) by user ${sub.participantEmail} for moderation review.`, "High");
          showToast(`Flagged ${sub.participantName}'s submission as inappropriate. High-severity audit alert logged.`, "warning");
          renderSubmissionsTable(event);
        }
      };
    });

    tableBody.querySelectorAll(".btn-sub-delete").forEach(btn => {
      btn.onclick = (e) => {
        const subId = e.currentTarget.dataset.id;
        const sub = event.submissions.find(s => s.id === subId);
        if (!sub) return;

        showConfirmationModal(
          "Delete User Submission Upload",
          `Are you sure you want to permanently delete the upload "${sub.fileName}"?`,
          "Historical statistics will be updated and the file metadata will be permanently deleted from the active registry.",
          async () => {
            if (USE_API) {
              try {
                const res = await fetch(`${API_URL}/api/events/${event.id}/submissions/${subId}`, {
                  method: "DELETE"
                });
                if (!res.ok) {
                  showToast("Failed to delete user submission from database API.", "error");
                  return;
                }
              } catch (err) {
                showToast("API connection error during deletion.", "error");
                return;
              }
            }
            event.submissions = event.submissions.filter(s => s.id !== subId);
            await recordAuditLog("Submissions Moderation", "DELETE_USER_SUBMISSION", `Deleted project submission file ${sub.fileName} belonging to ${sub.participantEmail} on event ${event.title}.`, "Medium");
            showToast(`Permanently deleted ${sub.participantName}'s project upload.`);
            
            // Update stats
            document.getElementById("sub-stat-count").textContent = event.submissions.length;
            const rate = event.registered > 0 ? ((event.submissions.length / event.registered) * 100).toFixed(1) + "%" : "0%";
            document.getElementById("sub-stat-rate").textContent = rate;

            renderSubmissionsTable(event);
          },
          true
        );
      };
    });
  }

  window.HEXA_APP = {
    downloadReport: (filename) => {
      showToast(`Downloading static report snapshot: ${filename}`);
      recordAuditLog("Reports Center", "DOWNLOAD_REPORT", `Downloaded formal report snapshot ${filename}`, "Low");
    }
  };

  // Main Application Bootstrapper
  async function bootApp() {
    bindEventModalListeners();
    await pingBackend();
    if (checkAuth()) {
      switchModule("dashboard");
    }
  }

  bootApp();
});
