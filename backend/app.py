import os
import json
import uuid
import datetime
from flask import Flask, request, jsonify
from flask_cors import CORS
import jwt

app = Flask(__name__)
CORS(app, resources={r"/api/*": {"origins": "*"}})

# Constants
SECRET_KEY = "hexa_secret_jwt_sign_key_change_in_production"
MONGO_URI = os.getenv("MONGO_URI", "mongodb://localhost:27017/")
DB_NAME = "hexaevents"

# Initial Mock Data (Synchronized with mockData.js)
INITIAL_DATA = {
  "stats": {
    "totalEmployees": 2140,
    "activeEmployees": 1984,
    "pendingEmployees": 156,
    "totalCoordinators": 62,
    "activeEvents": 14,
    "upcomingEvents": 28,
    "pendingApprovals": 5,
    "certificatesGenerated": 8420,
    "totalRevenue": "$342,800",
    "attendanceRate": "92.4%",
    "submissionRate": "82.5%",
    "platformHealth": "99.98%",
    "failedImports": 0
  },
  "coordinators": [
    {
      "id": "COORD-01",
      "name": "Sarah Jenkins",
      "email": "sarah.j@hexaevents.com",
      "avatar": "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100",
      "department": "Platform Engineering",
      "eventsAssigned": 3,
      "maxEvents": 4,
      "ssoEnabled": True,
      "status": "Active",
      "approvalStatus": "Verified",
      "performanceScore": 96,
      "npsScore": "+48",
      "avgResponseTime": "1.2 hrs"
    },
    {
      "id": "COORD-02",
      "name": "Michael Vance",
      "email": "m.vance@hexaevents.com",
      "avatar": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100",
      "department": "Cyber Security",
      "eventsAssigned": 2,
      "maxEvents": 3,
      "ssoEnabled": True,
      "status": "Active",
      "approvalStatus": "Verified",
      "performanceScore": 94,
      "npsScore": "+42",
      "avgResponseTime": "2.1 hrs"
    },
    {
      "id": "COORD-03",
      "name": "Elena Rostova",
      "email": "elena.r@hexaevents.com",
      "avatar": "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100",
      "department": "People & Talent",
      "eventsAssigned": 1,
      "maxEvents": 3,
      "ssoEnabled": True,
      "status": "Active",
      "approvalStatus": "Verified",
      "performanceScore": 91,
      "npsScore": "+39",
      "avgResponseTime": "1.8 hrs"
    },
    {
      "id": "COORD-04",
      "name": "Alex Rivera",
      "email": "alex.r@hexaevents.com",
      "avatar": "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100",
      "department": "Cloud Operations",
      "eventsAssigned": 3,
      "maxEvents": 3,
      "ssoEnabled": False,
      "status": "Active",
      "approvalStatus": "Pending Approval",
      "performanceScore": 88,
      "npsScore": "+35",
      "avgResponseTime": "3.4 hrs"
    }
  ],
  "users": [
    { "id": "USR-001", "name": "Arjun Sharma", "email": "arjun.s@hexaevents.com", "role": "Participant", "password": "user123", "department": "Data Science", "status": "Active", "lastLogin": "10 mins ago", "sso": "SSO Verified", "joined": "2023-01-15" },
    { "id": "USR-002", "name": "Sarah Jenkins", "email": "sarah.j@hexaevents.com", "role": "Coordinator", "password": "coordinator123", "department": "Platform Engineering", "status": "Active", "lastLogin": "1 hour ago", "sso": "SSO Verified", "joined": "2022-04-10" },
    { "id": "USR-003", "name": "David Chen", "email": "david.c@hexaevents.com", "role": "Organizer", "password": "organizer123", "department": "AI Research", "status": "Active", "lastLogin": "3 hours ago", "sso": "SSO Verified", "joined": "2023-08-22" },
    { "id": "USR-004", "name": "Priya Patel", "email": "priya.p@hexaevents.com", "role": "Participant", "password": "user123", "department": "Product Marketing", "status": "Pending", "lastLogin": "2 days ago", "sso": "Email Only", "joined": "2024-02-01" },
    { "id": "USR-005", "name": "Marcus Brody", "email": "marcus.b@hexaevents.com", "role": "Organizer", "password": "organizer123", "department": "DevOps Tech", "status": "Active", "lastLogin": "Yesterday", "sso": "SSO Verified", "joined": "2023-11-19" },
    { "id": "USR-006", "name": "Jessica Alba", "email": "jessica.a@hexaevents.com", "role": "HR / Manager", "password": "hr123", "department": "Human Resources", "status": "Active", "lastLogin": "Just now", "sso": "SSO Verified", "joined": "2021-09-05" },
    { "id": "USR-007", "name": "Victor Hugo", "email": "victor.h@hexaevents.com", "role": "Participant", "password": "user123", "department": "Finance", "status": "Inactive", "lastLogin": "30 days ago", "sso": "Disabled", "joined": "2022-02-14" },
    { "id": "ADM-9042", "name": "Ramya Krishnan", "email": "ramya.krishnan@hexaevents.com", "role": "Super Admin", "password": "admin123", "department": "Platform Operations", "status": "Active", "lastLogin": "Just now", "sso": "SSO Verified", "joined": "2022-03-01" }
  ],
  "events": [
    {
      "id": "EVT-101",
      "title": "AI & Deep Learning Summit 2026",
      "category": "Technology",
      "venue": "Main Auditorium & Hybrid Stream",
      "date": "2026-08-15",
      "time": "09:00 AM - 05:00 PM",
      "status": "Published",
      "capacity": 500,
      "registered": 462,
      "waitlist": 18,
      "approvalStatus": "Approved",
      "coordinator": { "name": "Sarah Jenkins", "email": "sarah.j@hexaevents.com", "avatar": "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100" },
      "organizers": ["David Chen", "Maya Lin"],
      "turnoutForecast": "94%",
      "budget": "$45,000",
      "certificateEnabled": True,
      "waitlistEnabled": True,
      "description": "Annual flagship summit bringing together AI researchers, industry leaders, and developers.",
      "submissionsEnabled": False,
      "submissionDeadline": "",
      "submissionConfig": { "githubOptional": False, "googleDriveOptional": False, "fileMandatory": False },
      "submissions": []
    },
    {
      "id": "EVT-102",
      "title": "Enterprise Cybersecurity Workshop",
      "category": "Security",
      "venue": "Executive Conference Hall B",
      "date": "2026-08-20",
      "time": "10:00 AM - 03:00 PM",
      "status": "Published",
      "capacity": 150,
      "registered": 150,
      "waitlist": 34,
      "approvalStatus": "Approved",
      "coordinator": { "name": "Michael Vance", "email": "m.vance@hexaevents.com", "avatar": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100" },
      "organizers": ["James Wilson"],
      "turnoutForecast": "98%",
      "budget": "$12,500",
      "certificateEnabled": True,
      "waitlistEnabled": True,
      "description": "Hands-on session on zero-trust architecture, threat simulation, and incident response.",
      "submissionsEnabled": False,
      "submissionDeadline": "",
      "submissionConfig": { "githubOptional": False, "googleDriveOptional: False": False, "fileMandatory": False },
      "submissions": []
    },
    {
      "id": "EVT-103",
      "title": "Global Leadership & Innovation Forum",
      "category": "Management",
      "venue": "Grand Ballroom, East Wing",
      "date": "2026-09-02",
      "time": "08:30 AM - 06:00 PM",
      "status": "Published",
      "capacity": 350,
      "registered": 210,
      "waitlist": 0,
      "approvalStatus": "Approved",
      "coordinator": { "name": "Elena Rostova", "email": "elena.r@hexaevents.com", "avatar": "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100" },
      "organizers": ["Robert Kim"],
      "turnoutForecast": "88%",
      "budget": "$38,000",
      "certificateEnabled": True,
      "waitlistEnabled": False,
      "description": "Keynote talks on digital transformation, organizational culture, and global expansion.",
      "submissionsEnabled": False,
      "submissionDeadline": "",
      "submissionConfig": { "githubOptional": False, "googleDriveOptional": False, "fileMandatory": False },
      "submissions": []
    },
    {
      "id": "EVT-104",
      "title": "Cloud Native & DevOps Hackathon",
      "category": "Engineering",
      "venue": "Innovation Hub Labs",
      "date": "2026-09-12",
      "time": "48-Hour Hackathon",
      "status": "Published",
      "capacity": 200,
      "registered": 85,
      "waitlist": 0,
      "approvalStatus": "Approved",
      "coordinator": { "name": "Alex Rivera", "email": "alex.r@hexaevents.com", "avatar": "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100" },
      "organizers": ["Priya Patel", "Marcus Brody"],
      "turnoutForecast": "78%",
      "budget": "$25,000",
      "certificateEnabled": True,
      "waitlistEnabled": True,
      "description": "48-hour challenge building resilient microservices and Kubernetes automation tools.",
      "submissionsEnabled": True,
      "submissionDeadline": "2026-09-14T23:59",
      "submissionConfig": { "githubOptional": True, "googleDriveOptional": True, "fileMandatory": True },
      "submissions": [
        { "id": "SUB-001", "participantName": "Arjun Sharma", "participantEmail": "arjun.s@hexaevents.com", "submittedAt": "2026-09-13 14:22", "githubLink": "https://github.com/arjunsharma/k8s-auto", "googleDriveLink": "https://drive.google.com/drive/folders/123", "fileName": "kubernetes_automation_architecture.pdf", "fileSize": "4.8 MB", "status": "Approved" },
        { "id": "SUB-002", "participantName": "Liam O'Connor", "participantEmail": "liam.oc@hexaevents.com", "submittedAt": "2026-09-13 18:45", "githubLink": "https://github.com/liamoc/devops-infra", "googleDriveLink": "", "fileName": "infra_deployment_pipeline.pptx", "fileSize": "7.2 MB", "status": "Pending" },
        { "id": "SUB-003", "participantName": "Samantha Roy", "participantEmail": "samantha.roy@hexaevents.com", "submittedAt": "2026-09-14 09:12", "githubLink": "", "googleDriveLink": "https://drive.google.com/drive/folders/456", "fileName": "malicious_file_mock_presentation.pdf", "fileSize": "12.4 MB", "status": "Flagged" }
      ]
    },
    {
      "id": "EVT-105",
      "title": "Product Design & UX Masterclass",
      "category": "Design",
      "venue": "Design Studio 304",
      "date": "2026-07-15",
      "time": "01:00 PM - 05:00 PM",
      "status": "Completed",
      "capacity": 100,
      "registered": 100,
      "waitlist": 12,
      "approvalStatus": "Approved",
      "coordinator": { "name": "Sarah Jenkins", "email": "sarah.j@hexaevents.com", "avatar": "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100" },
      "organizers": ["Tina Wang"],
      "turnoutForecast": "96%",
      "budget": "$8,000",
      "certificateEnabled": True,
      "waitlistEnabled": True,
      "description": "Deep dive into accessibility standards, micro-animations, and design system scaling.",
      "submissionsEnabled": False,
      "submissionDeadline": "",
      "submissionConfig": { "githubOptional": False, "googleDriveOptional": False, "fileMandatory": False },
      "submissions": []
    }
  ],
  "auditLogs": [
    { "id": "AUD-8921", "timestamp": "2026-07-27 18:14:02", "user": "Ramya Krishnan (Admin)", "module": "Security Settings", "action": "UPDATE_SECURITY_POLICY", "details": "Enabled Mandatory 2FA for all Admin accounts & set Session Timeout to 30 mins.", "ip": "192.168.1.42", "severity": "High" },
    { "id": "AUD-8920", "timestamp": "2026-07-27 17:45:30", "user": "Sarah Jenkins (Coordinator)", "module": "Event Management", "action": "PUBLISH_EVENT", "details": "Published event 'AI & Deep Learning Summit 2026' (Cap: 500).", "ip": "10.0.4.15", "severity": "Medium" },
    { "id": "AUD-8919", "timestamp": "2026-07-27 16:20:11", "user": "Ramya Krishnan (Admin)", "module": "Coordinator Assignment", "action": "ASSIGN_COORDINATOR", "details": "Assigned Michael Vance as Lead Coordinator for 'Enterprise Cybersecurity Workshop'.", "ip": "192.168.1.42", "severity": "Low" },
    { "id": "AUD-8918", "timestamp": "2026-07-27 15:10:00", "user": "System Automator", "module": "Audit & Backup", "action": "ENCRYPTED_BACKUP", "details": "Automated system snapshot snapshot_20260727 successfully created and verified.", "ip": "127.0.0.1", "severity": "Low" },
    { "id": "AUD-8917", "timestamp": "2026-07-27 14:05:44", "user": "Ramya Krishnan (Admin)", "module": "User Management", "action": "DEACTIVATE_USER", "details": "Deactivated user Victor Hugo (USR-007). Historical records soft-preserved per Rule 17.", "ip": "192.168.1.42", "severity": "High" }
  ],
  "aiConfig": {
    "masterToggle": True,
    "recommendationsEnabled": True,
    "predictionsEnabled": True,
    "summariesEnabled": True,
    "selectedModel": "Gemini 3.6 Pro (Enterprise)",
    "confidenceThreshold": 85,
    "autoReportGeneration": True
  }
}

# DB Abstractor
class Database:
    def __init__(self):
        self.use_mongo = False
        self.json_path = os.path.join(os.path.dirname(__file__), "db.json")
        self.setup_db()

    def setup_db(self):
        try:
            from pymongo import MongoClient
            print(f"Connecting to MongoDB at {MONGO_URI}...")
            client = MongoClient(MONGO_URI, serverSelectionTimeoutMS=2000)
            client.admin.command('ping')
            self.db = client[DB_NAME]
            self.use_mongo = True
            print("Successfully connected to MongoDB server!")
            
            # Bootstrap if empty
            if self.db.events.count_documents({}) == 0:
                print("Bootstrapping MongoDB with initial datasets...")
                self.db.users.insert_many(INITIAL_DATA["users"])
                self.db.events.insert_many(INITIAL_DATA["events"])
                self.db.coordinators.insert_many(INITIAL_DATA["coordinators"])
                self.db.audit_logs.insert_many(INITIAL_DATA["auditLogs"])
                self.db.stats.insert_one(INITIAL_DATA["stats"])
                self.db.ai_config.insert_one(INITIAL_DATA["aiConfig"])
        except Exception as e:
            print(f"MongoDB connection failed: {e}. Falling back to local JSON database backend.")
            self.use_mongo = False
            if not os.path.exists(self.json_path):
                with open(self.json_path, "w", encoding="utf-8") as f:
                    json.dump(INITIAL_DATA, f, indent=2, ensure_ascii=False)

    def _read_json(self):
        with open(self.json_path, "r", encoding="utf-8") as f:
            return json.load(f)

    def _write_json(self, data):
        with open(self.json_path, "w", encoding="utf-8") as f:
            json.dump(data, f, indent=2, ensure_ascii=False)

    def get_events(self):
        if self.use_mongo:
            return list(self.db.events.find({}, {"_id": 0}))
        return self._read_json()["events"]

    def add_event(self, event):
        if self.use_mongo:
            self.db.events.insert_one(event.copy())
        else:
            data = self._read_json()
            data["events"].append(event)
            self._write_json(data)

    def update_event(self, event_id, event_data):
        if self.use_mongo:
            self.db.events.update_one({"id": event_id}, {"$set": event_data})
        else:
            data = self._read_json()
            for idx, e in enumerate(data["events"]):
                if e["id"] == event_id:
                    data["events"][idx] = {**e, **event_data}
                    break
            self._write_json(data)

    def get_users(self):
        if self.use_mongo:
            return list(self.db.users.find({}, {"_id": 0}))
        return self._read_json()["users"]

    def update_user(self, user_id, user_data):
        if self.use_mongo:
            self.db.users.update_one({"id": user_id}, {"$set": user_data})
        else:
            data = self._read_json()
            for idx, u in enumerate(data["users"]):
                if u["id"] == user_id:
                    data["users"][idx] = {**u, **user_data}
                    break
            self._write_json(data)

    def get_coordinators(self):
        if self.use_mongo:
            return list(self.db.coordinators.find({}, {"_id": 0}))
        return self._read_json()["coordinators"]

    def get_audit_logs(self):
        if self.use_mongo:
            return list(self.db.audit_logs.find({}, {"_id": 0}).sort("timestamp", -1))
        logs = self._read_json()["auditLogs"]
        return sorted(logs, key=lambda x: x["timestamp"], reverse=True)

    def add_audit_log(self, log):
        if self.use_mongo:
            self.db.audit_logs.insert_one(log.copy())
        else:
            data = self._read_json()
            data["auditLogs"].insert(0, log)
            self._write_json(data)

    def get_stats(self):
        if self.use_mongo:
            res = self.db.stats.find_one({}, {"_id": 0})
            return res if res else INITIAL_DATA["stats"]
        return self._read_json()["stats"]

    def update_stats(self, stat_data):
        if self.use_mongo:
            self.db.stats.update_one({}, {"$set": stat_data}, upsert=True)
        else:
            data = self._read_json()
            data["stats"] = {**data["stats"], **stat_data}
            self._write_json(data)

db_handle = Database()

# Helpers
def generate_token(user):
    payload = {
        "exp": datetime.datetime.utcnow() + datetime.timedelta(days=1),
        "iat": datetime.datetime.utcnow(),
        "sub": user["email"],
        "role": user["role"]
    }
    return jwt.encode(payload, SECRET_KEY, algorithm="HS256")

# Routes
@app.route("/api/ping", methods=["GET"])
def ping():
    return jsonify({"success": True, "message": "HEXA Events API server active", "databaseMode": "MongoDB" if db_handle.use_mongo else "JSON File"})

@app.route("/api/auth/login", methods=["POST"])
def login():
    req = request.get_json() or {}
    email = req.get("email", "").strip()
    password = req.get("password", "").strip()
    is_sso = req.get("sso", False)

    users = db_handle.get_users()
    user = next((u for u in users if u["email"].lower() == email.lower()), None)

    if is_sso:
        if not email.endswith("@hexaevents.com"):
            return jsonify({"success": False, "message": "SSO access restricted to corporate domain."}), 403
        
        # Auto-provision user if they do not exist
        if not user:
            parts = email.split("@")[0].split(".")
            first = parts[0].capitalize()
            last = parts[1].capitalize() if len(parts) > 1 else "Staff"
            user = {
                "id": f"USR-{uuid.uuid4().hex[:4].upper()}",
                "name": f"{first} {last}",
                "email": email,
                "role": "Participant",
                "password": "user123",
                "department": "Operations",
                "status": "Active",
                "lastLogin": "Just now",
                "sso": "SSO Verified",
                "joined": datetime.date.today().isoformat()
            }
            # Append new user to DB
            if db_handle.use_mongo:
                db_handle.db.users.insert_one(user.copy())
            else:
                data = db_handle._read_json()
                data["users"].append(user)
                db_handle._write_json(data)
        
        token = generate_token(user)
        return jsonify({"success": True, "token": token, "user": user})

    # Standard JWT Login
    if user and user["password"] == password:
        if user["status"] == "Inactive":
            return jsonify({"success": False, "message": "This account has been deactivated (Rule 17)."}), 403
        token = generate_token(user)
        return jsonify({"success": True, "token": token, "user": user})
        
    return jsonify({"success": False, "message": "Invalid email or password."}), 401

@app.route("/api/stats", methods=["GET"])
def get_stats():
    return jsonify({"success": True, "data": db_handle.get_stats()})

@app.route("/api/events", methods=["GET", "POST"])
def events():
    if request.method == "GET":
        return jsonify({"success": True, "data": db_handle.get_events()})
    
    # POST - Create new event
    req = request.get_json()
    db_handle.add_event(req)
    return jsonify({"success": True, "data": req})

@app.route("/api/events/<event_id>", methods=["PUT"])
def update_event(event_id):
    req = request.get_json()
    db_handle.update_event(event_id, req)
    return jsonify({"success": True, "message": "Event updated successfully"})

@app.route("/api/events/<event_id>/submissions", methods=["GET"])
def get_submissions(event_id):
    events_list = db_handle.get_events()
    event = next((e for e in events_list if e["id"] == event_id), None)
    if not event:
        return jsonify({"success": False, "message": "Event not found"}), 404
    return jsonify({"success": True, "data": event.get("submissions", [])})

@app.route("/api/events/<event_id>/submissions/<sub_id>", methods=["PATCH", "DELETE"])
def moderate_submission(event_id, sub_id):
    events_list = db_handle.get_events()
    event = next((e for e in events_list if e["id"] == event_id), None)
    if not event:
        return jsonify({"success": False, "message": "Event not found"}), 404

    submissions = event.get("submissions", [])

    if request.method == "DELETE":
        updated_subs = [s for s in submissions if s["id"] != sub_id]
        db_handle.update_event(event_id, {"submissions": updated_subs})
        return jsonify({"success": True, "message": "Submission deleted"})

    # PATCH - Approve or Flag
    req = request.get_json()
    status = req.get("status")
    for s in submissions:
        if s["id"] == sub_id:
            s["status"] = status
            break
    db_handle.update_event(event_id, {"submissions": submissions})
    return jsonify({"success": True, "message": f"Submission status set to {status}"})

@app.route("/api/coordinators", methods=["GET"])
def get_coordinators():
    return jsonify({"success": True, "data": db_handle.get_coordinators()})

@app.route("/api/users", methods=["GET"])
def get_users():
    return jsonify({"success": True, "data": db_handle.get_users()})

@app.route("/api/users/<user_id>", methods=["PATCH"])
def update_user_status(user_id):
    req = request.get_json()
    db_handle.update_user(user_id, req)
    return jsonify({"success": True, "message": "User updated"})

@app.route("/api/audit-logs", methods=["GET", "POST"])
def audit_logs():
    if request.method == "GET":
        return jsonify({"success": True, "data": db_handle.get_audit_logs()})
    
    # POST
    req = request.get_json()
    db_handle.add_audit_log(req)
    return jsonify({"success": True, "message": "Log recorded"})

if __name__ == "__main__":
    port = int(os.getenv("PORT", 5000))
    print(f"Starting server on port {port}...")
    app.run(host="0.0.0.0", port=port, debug=True)
