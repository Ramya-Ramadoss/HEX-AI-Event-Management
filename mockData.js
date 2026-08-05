// HEXA Events Mock Dataset & Platform State Management
window.HEXA_DATA = {
  currentUser: {
    id: "ADM-9042",
    name: "Ramya Krishnan",
    role: "Super Admin",
    department: "Platform Operations",
    email: "ramya.krishnan@hexaevents.com",
    phone: "+1 (555) 234-8901",
    office: "Building A, Floor 4, HQ",
    manager: "Chief Technology Officer",
    avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80",
    adminSince: "March 2022",
    lastLogin: "Today at 09:14 AM (192.168.1.42)",
    skills: ["Platform Architecture", "RBAC Security", "AI Integration", "Compliance Audit"],
    bio: "Lead Platform Administrator responsible for enterprise event governance, role-based access control, and platform infrastructure across HEXA Events."
  },

  stats: {
    totalEmployees: 2140,
    activeEmployees: 1984,
    pendingEmployees: 156,
    totalCoordinators: 62,
    activeEvents: 14,
    upcomingEvents: 28,
    pendingApprovals: 5,
    certificatesGenerated: 8420,
    totalRevenue: "$342,800",
    attendanceRate: "92.4%",
    submissionRate: "82.5%",
    platformHealth: "99.98%",
    failedImports: 0
  },

  notifications: [
    { id: 1, type: "event", title: "New Event Proposed", message: "Coordinator Alex Rivera submitted 'AI Innovation Summit 2026' for governance review.", time: "10 mins ago", read: false, icon: "calendar" },
    { id: 2, type: "ai", title: "AI Risk Alert Generated", message: "Hackathon registrations are lagging by 22% compared to Q2 historical benchmark.", time: "45 mins ago", read: false, icon: "sparkles" },
    { id: 3, type: "security", title: "Security Audit Passed", message: "Quarterly RBAC & IP allowlist compliance scan finished with 0 violations.", time: "2 hours ago", read: true, icon: "shield-check" },
    { id: 4, type: "system", title: "System Backup Complete", message: "Automated database snapshot snapshot_20260727 encrypted & stored safely.", time: "5 hours ago", read: true, icon: "database" },
    { id: 5, type: "approval", title: "Coordinator Assigned", message: "Sarah Jenkins assigned to lead 'Global Tech Expo' (Workload: 2/3).", time: "1 day ago", read: true, icon: "user-check" }
  ],

  events: [
    {
      id: "EVT-101",
      title: "AI & Deep Learning Summit 2026",
      category: "Technology",
      venue: "Main Auditorium & Hybrid Stream",
      date: "2026-08-15",
      time: "09:00 AM - 05:00 PM",
      status: "Published",
      capacity: 500,
      registered: 462,
      waitlist: 18,
      approvalStatus: "Approved",
      coordinator: { name: "Sarah Jenkins", email: "sarah.j@hexaevents.com", avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100" },
      organizers: ["David Chen", "Maya Lin"],
      turnoutForecast: "94%",
      budget: "$45,000",
      certificateEnabled: true,
      waitlistEnabled: true,
      description: "Annual flagship summit bringing together AI researchers, industry leaders, and developers.",
      submissionsEnabled: false,
      submissionDeadline: "",
      submissionConfig: { githubOptional: false, googleDriveOptional: false, fileMandatory: false },
      submissions: []
    },
    {
      id: "EVT-102",
      title: "Enterprise Cybersecurity Workshop",
      category: "Security",
      venue: "Executive Conference Hall B",
      date: "2026-08-20",
      time: "10:00 AM - 03:00 PM",
      status: "Published",
      capacity: 150,
      registered: 150,
      waitlist: 34,
      approvalStatus: "Approved",
      coordinator: { name: "Michael Vance", email: "m.vance@hexaevents.com", avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100" },
      organizers: ["James Wilson"],
      turnoutForecast: "98%",
      budget: "$12,500",
      certificateEnabled: true,
      waitlistEnabled: true,
      description: "Hands-on session on zero-trust architecture, threat simulation, and incident response.",
      submissionsEnabled: false,
      submissionDeadline: "",
      submissionConfig: { githubOptional: false, googleDriveOptional: false, fileMandatory: false },
      submissions: []
    },
    {
      id: "EVT-103",
      title: "Global Leadership & Innovation Forum",
      category: "Management",
      venue: "Grand Ballroom, East Wing",
      date: "2026-09-02",
      time: "08:30 AM - 06:00 PM",
      status: "Published",
      capacity: 350,
      registered: 210,
      waitlist: 0,
      approvalStatus: "Approved",
      coordinator: { name: "Elena Rostova", email: "elena.r@hexaevents.com", avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100" },
      organizers: ["Robert Kim"],
      turnoutForecast: "88%",
      budget: "$38,000",
      certificateEnabled: true,
      waitlistEnabled: false,
      description: "Keynote talks on digital transformation, organizational culture, and global expansion.",
      submissionsEnabled: false,
      submissionDeadline: "",
      submissionConfig: { githubOptional: false, googleDriveOptional: false, fileMandatory: false },
      submissions: []
    },
    {
      id: "EVT-104",
      title: "Cloud Native & DevOps Hackathon",
      category: "Engineering",
      venue: "Innovation Hub Labs",
      date: "2026-09-12",
      time: "48-Hour Hackathon",
      status: "Published",
      capacity: 200,
      registered: 85,
      waitlist: 0,
      approvalStatus: "Approved",
      coordinator: { name: "Alex Rivera", email: "alex.r@hexaevents.com", avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100" },
      organizers: ["Priya Patel", "Marcus Brody"],
      turnoutForecast: "78%",
      budget: "$25,000",
      certificateEnabled: true,
      waitlistEnabled: true,
      description: "48-hour challenge building resilient microservices and Kubernetes automation tools.",
      submissionsEnabled: true,
      submissionDeadline: "2026-09-14T23:59",
      submissionConfig: { githubOptional: true, googleDriveOptional: true, fileMandatory: true },
      submissions: [
        { id: "SUB-001", participantName: "Arjun Sharma", participantEmail: "arjun.s@hexaevents.com", submittedAt: "2026-09-13 14:22", githubLink: "https://github.com/arjunsharma/k8s-auto", googleDriveLink: "https://drive.google.com/drive/folders/123", fileName: "kubernetes_automation_architecture.pdf", fileSize: "4.8 MB", status: "Approved" },
        { id: "SUB-002", participantName: "Liam O'Connor", participantEmail: "liam.oc@hexaevents.com", submittedAt: "2026-09-13 18:45", githubLink: "https://github.com/liamoc/devops-infra", googleDriveLink: "", fileName: "infra_deployment_pipeline.pptx", fileSize: "7.2 MB", status: "Pending" },
        { id: "SUB-003", participantName: "Samantha Roy", participantEmail: "samantha.roy@hexaevents.com", submittedAt: "2026-09-14 09:12", githubLink: "", googleDriveLink: "https://drive.google.com/drive/folders/456", fileName: "malicious_file_mock_presentation.pdf", fileSize: "12.4 MB", status: "Flagged" }
      ]
    },
    {
      id: "EVT-105",
      title: "Product Design & UX Masterclass",
      category: "Design",
      venue: "Design Studio 304",
      date: "2026-07-15",
      time: "01:00 PM - 05:00 PM",
      status: "Completed",
      capacity: 100,
      registered: 100,
      waitlist: 12,
      approvalStatus: "Approved",
      coordinator: { name: "Sarah Jenkins", email: "sarah.j@hexaevents.com", avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100" },
      organizers: ["Tina Wang"],
      turnoutForecast: "96%",
      budget: "$8,000",
      certificateEnabled: true,
      waitlistEnabled: true,
      description: "Deep dive into accessibility standards, micro-animations, and design system scaling.",
      submissionsEnabled: false,
      submissionDeadline: "",
      submissionConfig: { githubOptional: false, googleDriveOptional: false, fileMandatory: false },
      submissions: []
    }
  ],

  coordinators: [
    {
      id: "COORD-01",
      name: "Sarah Jenkins",
      email: "sarah.j@hexaevents.com",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100",
      department: "Platform Engineering",
      eventsAssigned: 3,
      maxEvents: 4,
      ssoEnabled: true,
      status: "Active",
      approvalStatus: "Verified",
      performanceScore: 96,
      npsScore: "+48",
      avgResponseTime: "1.2 hrs"
    },
    {
      id: "COORD-02",
      name: "Michael Vance",
      email: "m.vance@hexaevents.com",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100",
      department: "Cyber Security",
      eventsAssigned: 2,
      maxEvents: 3,
      ssoEnabled: true,
      status: "Active",
      approvalStatus: "Verified",
      performanceScore: 94,
      npsScore: "+42",
      avgResponseTime: "2.1 hrs"
    },
    {
      id: "COORD-03",
      name: "Elena Rostova",
      email: "elena.r@hexaevents.com",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100",
      department: "People & Talent",
      eventsAssigned: 1,
      maxEvents: 3,
      ssoEnabled: true,
      status: "Active",
      approvalStatus: "Verified",
      performanceScore: 91,
      npsScore: "+39",
      avgResponseTime: "1.8 hrs"
    },
    {
      id: "COORD-04",
      name: "Alex Rivera",
      email: "alex.r@hexaevents.com",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100",
      department: "Cloud Operations",
      eventsAssigned: 3,
      maxEvents: 3, // At capacity!
      ssoEnabled: false,
      status: "Active",
      approvalStatus: "Pending Approval",
      performanceScore: 88,
      npsScore: "+35",
      avgResponseTime: "3.4 hrs"
    }
  ],

  users: [
    { id: "USR-001", name: "Arjun Sharma", email: "arjun.s@hexaevents.com", role: "Participant", password: "user123", department: "Data Science", status: "Active", lastLogin: "10 mins ago", sso: "SSO Verified", joined: "2023-01-15" },
    { id: "USR-002", name: "Sarah Jenkins", email: "sarah.j@hexaevents.com", role: "Coordinator", password: "coordinator123", department: "Platform Engineering", status: "Active", lastLogin: "1 hour ago", sso: "SSO Verified", joined: "2022-04-10" },
    { id: "USR-003", name: "David Chen", email: "david.c@hexaevents.com", role: "Organizer", password: "organizer123", department: "AI Research", status: "Active", lastLogin: "3 hours ago", sso: "SSO Verified", joined: "2023-08-22" },
    { id: "USR-004", name: "Priya Patel", email: "priya.p@hexaevents.com", role: "Participant", password: "user123", department: "Product Marketing", status: "Pending", lastLogin: "2 days ago", sso: "Email Only", joined: "2024-02-01" },
    { id: "USR-005", name: "Marcus Brody", email: "marcus.b@hexaevents.com", role: "Organizer", password: "organizer123", department: "DevOps Tech", status: "Active", lastLogin: "Yesterday", sso: "SSO Verified", joined: "2023-11-19" },
    { id: "USR-006", name: "Jessica Alba", email: "jessica.a@hexaevents.com", role: "HR / Manager", password: "hr123", department: "Human Resources", status: "Active", lastLogin: "Just now", sso: "SSO Verified", joined: "2021-09-05" },
    { id: "USR-007", name: "Victor Hugo", email: "victor.h@hexaevents.com", role: "Participant", password: "user123", department: "Finance", status: "Inactive", lastLogin: "30 days ago", sso: "Disabled", joined: "2022-02-14" },
    { id: "ADM-9042", name: "Ramya Krishnan", email: "ramya.krishnan@hexaevents.com", role: "Super Admin", password: "admin123", department: "Platform Operations", status: "Active", lastLogin: "Just now", sso: "SSO Verified", joined: "2022-03-01" }
  ],

  gamifiedParticipants: [
    {
      id: "P-101",
      name: "Arjun Sharma",
      department: "Data Science",
      level: "Level 14 · Event Champion",
      xp: 9850,
      badges: 24,
      rank: "#1",
      attendanceRate: "98%",
      avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100",
      topBadge: "AI Summit MVP",
      eventsJoined: 18
    },
    {
      id: "P-102",
      name: "Samantha Roy",
      department: "Product Design",
      level: "Level 12 · Tech Innovator",
      xp: 8420,
      badges: 19,
      rank: "#2",
      attendanceRate: "95%",
      avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=100",
      topBadge: "UX Master",
      eventsJoined: 15
    },
    {
      id: "P-103",
      name: "Liam O'Connor",
      department: "Cloud Architecture",
      level: "Level 11 · Hackathon Ace",
      xp: 7600,
      badges: 16,
      rank: "#3",
      attendanceRate: "91%",
      avatar: "https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=100",
      topBadge: "DevOps Hero",
      eventsJoined: 14
    },
    {
      id: "P-104",
      name: "Ananya Desai",
      department: "Cyber Security",
      level: "Level 9 · Security Guardian",
      xp: 6200,
      badges: 13,
      rank: "#4",
      attendanceRate: "89%",
      avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100",
      topBadge: "Shield Master",
      eventsJoined: 11
    }
  ],

  aiInsights: [
    {
      id: 1,
      type: "Risk Alert",
      badge: "Action Required",
      badgeClass: "badge-warning",
      title: "Cloud Native Hackathon Registrations Lagging",
      description: "Registrations for 'Cloud Native & DevOps Hackathon' are 22% below historical averages for Q3 engineering events. AI analysis indicates high overlap with mid-year sprint deadlines.",
      recommendedAction: "Send targeted email blast to Cloud Ops department and extend early-bird submission window by 5 days.",
      confidence: "91% Confidence",
      impact: "High Impact"
    },
    {
      id: 2,
      type: "Success Insight",
      badge: "Positive Trend",
      badgeClass: "badge-success",
      title: "AI Summit Exceeding Capacity Expectations",
      description: "The AI & Deep Learning Summit reached 92% capacity within 48 hours of publish. Waitlist has grown to 18 attendees.",
      recommendedAction: "Upgrade stream capacity by enabling overflow virtual rooms to capture waiting list demand.",
      confidence: "96% Confidence",
      impact: "High Revenue Opportunity"
    },
    {
      id: 3,
      type: "Coordinator Recommendation",
      badge: "Workload Balancing",
      badgeClass: "badge-accent",
      title: "Alex Rivera Nearing Workload Threshold",
      description: "Coordinator Alex Rivera is assigned to 3 overlapping events in September. Per Governance Rule 13, further assignments will trigger blocking warnings.",
      recommendedAction: "Reassign 'DevOps Hackathon' co-coordination duties to Elena Rostova (1/3 events active).",
      confidence: "88% Confidence",
      impact: "Operational Risk Mitigation"
    }
  ],

  auditLogs: [
    { id: "AUD-8921", timestamp: "2026-07-27 18:14:02", user: "Ramya Krishnan (Admin)", module: "Security Settings", action: "UPDATE_SECURITY_POLICY", details: "Enabled Mandatory 2FA for all Admin accounts & set Session Timeout to 30 mins.", ip: "192.168.1.42", severity: "High" },
    { id: "AUD-8920", timestamp: "2026-07-27 17:45:30", user: "Sarah Jenkins (Coordinator)", module: "Event Management", action: "PUBLISH_EVENT", details: "Published event 'AI & Deep Learning Summit 2026' (Cap: 500).", ip: "10.0.4.15", severity: "Medium" },
    { id: "AUD-8919", timestamp: "2026-07-27 16:20:11", user: "Ramya Krishnan (Admin)", module: "Coordinator Assignment", action: "ASSIGN_COORDINATOR", details: "Assigned Michael Vance as Lead Coordinator for 'Enterprise Cybersecurity Workshop'.", ip: "192.168.1.42", severity: "Low" },
    { id: "AUD-8918", timestamp: "2026-07-27 15:10:00", user: "System Automator", module: "Audit & Backup", action: "ENCRYPTED_BACKUP", details: "Automated system snapshot snapshot_20260727 successfully created and verified.", ip: "127.0.0.1", severity: "Low" },
    { id: "AUD-8917", timestamp: "2026-07-27 14:05:44", user: "Ramya Krishnan (Admin)", module: "User Management", action: "DEACTIVATE_USER", details: "Deactivated user Victor Hugo (USR-007). Historical records soft-preserved per Rule 17.", ip: "192.168.1.42", severity: "High" }
  ],

  securityConfig: {
    twoFactorEnforced: true,
    sessionTimeout: 30, // minutes
    ipAllowlistEnabled: true,
    allowedIPs: ["192.168.1.0/24", "10.0.0.0/16"],
    auditLoggingStrict: true,
    minPasswordLength: 12,
    passwordComplexity: "High (Special + Case + Number)",
    failedLoginLockout: 5
  },

  aiConfig: {
    masterToggle: true,
    recommendationsEnabled: true,
    predictionsEnabled: true,
    summariesEnabled: true,
    selectedModel: "Gemini 3.6 Pro (Enterprise)",
    confidenceThreshold: 85,
    autoReportGeneration: true
  }
};
