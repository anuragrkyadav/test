"use client";

import React, { useState, useEffect } from "react";
import Sidebar from "@/components/Sidebar";
import Navbar from "@/components/Navbar";
import AnalyticsCards from "@/components/AnalyticsCards";
import AnalyticsCharts from "@/components/AnalyticsCharts";
import SchoolTable, { SchoolItem } from "@/components/SchoolTable";
import ActivityPanel, { ActivityItem } from "@/components/ActivityPanel";
import { NotificationItem } from "@/components/NotificationsDropdown";
import {
  School,
  CheckCircle2,
  Users,
  GraduationCap,
  DollarSign,
  AlertTriangle,
  Layers,
  Activity,
  FileSpreadsheet,
  AlertOctagon,
  Clock,
  Sparkles,
  X,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

// Helper component for Professional Empty/Placeholder states
function EmptyStateTab({ title, subtitle, icon: Icon }: { title: string; subtitle: string; icon: React.ElementType }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="glass-panel rounded-3xl p-12 text-center border-card-border max-w-lg mx-auto my-16 shadow-lg"
    >
      <div className="w-16 h-16 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary mx-auto mb-5 shadow-sm">
        <Icon className="w-8 h-8" />
      </div>
      <h3 className="text-lg font-bold text-foreground">{title}</h3>
      <p className="text-xs text-muted mt-2 max-w-sm mx-auto leading-relaxed">{subtitle}</p>
      <button className="mt-6 px-4 py-2 bg-primary text-white text-xs font-semibold rounded-xl hover:bg-primary/95 transition-all shadow-md shadow-primary/10 cursor-pointer">
        Initialize Module
      </button>
    </motion.div>
  );
}

export default function SuperAdminConsole() {
  // Loading & Sync state
  const [loading, setLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);

  // Appearance states
  const [isDark, setIsDark] = useState(true);
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  // Routing states
  const [activeTab, setActiveTab] = useState("dashboard");

  // Custom Toast notification states
  const [toast, setToast] = useState<{ message: string; type: "success" | "warning" | "danger" | "info" } | null>(null);

  // 1. Initial State Data Sets (Schools database)
  const [schools, setSchools] = useState<SchoolItem[]>([
    {
      id: "sch-1",
      name: "Oakridge International School",
      schoolId: "SCH-8840",
      plan: "Premium Enterprise",
      status: "Active",
      students: 12500,
      teachers: 840,
      expiryDate: "2026-12-15",
      email: "info@oakridgeschool.edu",
      phone: "+1 (555) 019-28",
    },
    {
      id: "sch-2",
      name: "St. Jude Jesuit Academy",
      schoolId: "SCH-3129",
      plan: "Standard SaaS",
      status: "Active",
      students: 4800,
      teachers: 320,
      expiryDate: "2026-06-02",
      email: "admin@stjude.org",
      phone: "+1 (555) 014-99",
    },
    {
      id: "sch-3",
      name: "Summit Tech Science High",
      schoolId: "SCH-4512",
      plan: "Premium Enterprise",
      status: "Suspended",
      students: 9800,
      teachers: 610,
      expiryDate: "2026-05-10",
      email: "contact@summittech.edu",
      phone: "+1 (555) 018-77",
    },
    {
      id: "sch-4",
      name: "Greenwood Montessori School",
      schoolId: "SCH-9981",
      plan: "Basic Starter",
      status: "Pending",
      students: 850,
      teachers: 45,
      expiryDate: "2026-08-30",
      email: "hello@greenwoodmontessori.com",
      phone: "+1 (555) 011-22",
    },
    {
      id: "sch-5",
      name: "Riverdale Collegiate Institute",
      schoolId: "SCH-5632",
      plan: "Standard SaaS",
      status: "Active",
      students: 6200,
      teachers: 410,
      expiryDate: "2027-02-18",
      email: "principal@riverdalecollegiate.ca",
      phone: "+1 (555) 012-34",
    },
  ]);

  // 2. Initial State Data Sets (System notifications)
  const [notifications, setNotifications] = useState<NotificationItem[]>([
    {
      id: "nt-1",
      type: "warning",
      title: "Subscription Expiration",
      description: "St. Jude Jesuit Academy's subscription expires in 7 days.",
      time: "2h ago",
      read: false,
    },
    {
      id: "nt-2",
      type: "security",
      title: "Security Alert",
      description: "Multiple failed login attempts detected on SCH-4512 console (Summit Tech).",
      time: "4h ago",
      read: false,
    },
    {
      id: "nt-3",
      type: "support",
      title: "Critical Support Ticket",
      description: "Oakridge School raised a critical sync request for grades portal integration.",
      time: "1d ago",
      read: true,
    },
    {
      id: "nt-4",
      type: "info",
      title: "New Registration System",
      description: "Riverdale Collegiate Institute successfully finalized cloud migration.",
      time: "2d ago",
      read: true,
    },
  ]);

  // 3. Initial State Data Sets (Telemetry audit logs)
  const [activities, setActivities] = useState<ActivityItem[]>([
    {
      id: "act-1",
      type: "registration",
      title: "New School Registered",
      description: "Riverdale Collegiate Institute onboarded to Standard SaaS plan.",
      time: "10 mins ago",
      badge: "Onboarding Completed",
      badgeType: "success",
    },
    {
      id: "act-2",
      type: "payment",
      title: "Invoice Paid",
      description: "St. Jude Jesuit Academy paid invoice #INV-2026-049 for $2,500.",
      time: "2 hours ago",
      badge: "Paid",
      badgeType: "info",
    },
    {
      id: "act-3",
      type: "login",
      title: "Console Access Failure",
      description: "Blocked 5 failed admin logins on Summit Tech panel from IP 203.0.113.88.",
      time: "4 hours ago",
      badge: "Security Alert",
      badgeType: "danger",
    },
    {
      id: "act-4",
      type: "ticket",
      title: "Critical Sync Ticket",
      description: "Ticket #1088 opened by Oakridge International: 'SIS API Endpoint Latency'.",
      time: "1 day ago",
      badge: "Open Ticket",
      badgeType: "warning",
    },
    {
      id: "act-5",
      type: "registration",
      title: "Summit Tech High Suspended",
      description: "Subscription expired. System services automatically throttled.",
      time: "2 days ago",
      badge: "Suspended Status",
      badgeType: "purple",
    },
  ]);

  // Toast helper triggers
  const triggerToast = (message: string, type: "success" | "warning" | "danger" | "info") => {
    setToast({ message, type });
  };

  useEffect(() => {
    if (toast) {
      const timer = setTimeout(() => setToast(null), 4000);
      return () => clearTimeout(timer);
    }
  }, [toast]);

  // Manage Dark/Light theme class application
  useEffect(() => {
    const isDarkStored = localStorage.getItem("theme") !== "light";
    setIsDark(isDarkStored);
  }, []);

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [isDark]);

  // Simulate dashboard sync loaders
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  const handleRefreshData = () => {
    setIsRefreshing(true);
    triggerToast("Initiating live sync with cloud nodes...", "info");
    setTimeout(() => {
      setIsRefreshing(false);
      triggerToast("Telemetry data synced successfully.", "success");
    }, 1200);
  };

  // 4. CRUD School Actions (connecting components)
  const handleAddSchool = (newSchool: Omit<SchoolItem, "id">) => {
    const id = "sch-" + Date.now();
    const created: SchoolItem = { id, ...newSchool };

    // Append to list
    setSchools((prev) => [created, ...prev]);

    // Push system alert notification
    const newNt: NotificationItem = {
      id: "nt-" + Date.now(),
      type: "info",
      title: "New Registration",
      description: `${newSchool.name} registered under ID ${newSchool.schoolId}.`,
      time: "Just now",
      read: false,
    };
    setNotifications((prev) => [newNt, ...prev]);

    // Log in telemetry vertical timeline
    const newAct: ActivityItem = {
      id: "act-" + Date.now(),
      type: "registration",
      title: "School registered",
      description: `${newSchool.name} successfully onboarded to the ${newSchool.plan}.`,
      time: "Just now",
      badge: "Active Setup",
      badgeType: "success",
    };
    setActivities((prev) => [newAct, ...prev]);
  };

  const handleEditSchool = (updatedSchool: SchoolItem) => {
    setSchools((prev) => prev.map((s) => (s.id === updatedSchool.id ? updatedSchool : s)));

    // Log edit activity
    const newAct: ActivityItem = {
      id: "act-" + Date.now(),
      type: "payment",
      title: "School Modified",
      description: `Super Admin adjusted settings for ${updatedSchool.name}.`,
      time: "Just now",
      badge: "Config Sync",
      badgeType: "info",
    };
    setActivities((prev) => [newAct, ...prev]);
  };

  const handleDeleteSchool = (id: string) => {
    const target = schools.find((s) => s.id === id);
    if (!target) return;

    setSchools((prev) => prev.filter((s) => s.id !== id));

    // Push warning notification
    const newNt: NotificationItem = {
      id: "nt-" + Date.now(),
      type: "security",
      title: "Security: System Removal",
      description: `Institution ${target.name} (${target.schoolId}) terminated.`,
      time: "Just now",
      read: false,
    };
    setNotifications((prev) => [newNt, ...prev]);

    // Log deletion
    const newAct: ActivityItem = {
      id: "act-" + Date.now(),
      type: "login",
      title: "Institution Removed",
      description: `Cleaned telemetry states and databases for ${target.name}.`,
      time: "Just now",
      badge: "Terminated",
      badgeType: "danger",
    };
    setActivities((prev) => [newAct, ...prev]);
  };

  // 5. Dynamic Calculations for KPI cards
  const totalSchools = schools.length;
  const activeSchools = schools.filter((s) => s.status === "Active").length;
  const totalStudents = schools.reduce((acc, s) => acc + s.students, 0);
  const totalTeachers = schools.reduce((acc, s) => acc + s.teachers, 0);

  // Formula revenue calculator
  const totalRevenue = schools.reduce((acc, s) => {
    if (s.plan === "Premium Enterprise") return acc + 5000;
    if (s.plan === "Standard SaaS") return acc + 2500;
    return acc + 1000;
  }, 0);

  const expiredSubscribedCount = schools.filter((s) => {
    const expiry = new Date(s.expiryDate);
    return expiry < new Date() || s.status === "Suspended";
  }).length;

  // Compile KPI card elements
  const cardsData = [
    {
      id: "c-1",
      title: "Total Schools",
      value: totalSchools,
      growth: "+14.2% wk/wk",
      isPositive: true,
      color: "primary" as const,
      icon: School,
      sparkline: [3, 4, 3, 5, 4, 6, 7, totalSchools],
    },
    {
      id: "c-2",
      title: "Active Nodes",
      value: activeSchools,
      growth: "+8.4% mo/mo",
      isPositive: true,
      color: "success" as const,
      icon: CheckCircle2,
      sparkline: [2, 3, 3, 4, 3, 4, 5, activeSchools],
    },
    {
      id: "c-3",
      title: "Total Students",
      value: totalStudents,
      growth: "+22.1% yr/yr",
      isPositive: true,
      color: "accent" as const,
      icon: Users,
      sparkline: [18000, 21000, 24000, 27000, 29000, 31000, 33000, totalStudents],
    },
    {
      id: "c-4",
      title: "Instructors",
      value: totalTeachers,
      growth: "+11.8% yr/yr",
      isPositive: true,
      color: "purple" as const,
      icon: GraduationCap,
      sparkline: [1200, 1400, 1500, 1700, 1900, 2100, 2150, totalTeachers],
    },
    {
      id: "c-5",
      title: "Total Revenue",
      value: totalRevenue,
      prefix: "$",
      growth: "+15.6% mo/mo",
      isPositive: true,
      color: "success" as const,
      icon: DollarSign,
      sparkline: [9000, 11000, 12500, 13000, 14000, 14500, 15500, totalRevenue],
    },
    {
      id: "c-6",
      title: "Expired Contracts",
      value: expiredSubscribedCount,
      growth: "-10.0% wk/wk",
      isPositive: false,
      color: "danger" as const,
      icon: AlertTriangle,
      sparkline: [3, 2, 2, 1, 2, 1, 0, expiredSubscribedCount],
    },
  ];

  // 6. Notification drop-down callbacks
  const handleMarkAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
    triggerToast("All notifications marked as read.", "success");
  };

  const handleMarkAsRead = (id: string) => {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)));
  };

  const handleClearAllNotifications = () => {
    setNotifications([]);
    triggerToast("Notification logs cleared.", "info");
  };

  // Skeleton Loader for first initialization
  if (loading) {
    return (
      <div className="min-h-screen bg-background flex flex-col justify-center items-center relative overflow-hidden transition-colors duration-300">
        {/* Colorful glows */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-primary/10 blur-[100px] animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full bg-accent/10 blur-[100px] animate-pulse" />

        <div className="flex flex-col items-center gap-4 z-10 text-center">
          <div className="relative flex items-center justify-center">
            <div className="w-16 h-16 rounded-2xl bg-primary flex items-center justify-center shadow-2xl shadow-primary/30 animate-bounce">
              <GraduationCap className="w-10 h-10 text-white" />
            </div>
            <span className="absolute inset-0 rounded-2xl border-2 border-primary animate-ping" />
          </div>

          <div>
            <h1 className="text-lg font-black text-foreground tracking-widest mt-2 uppercase">
              SCHOLAR<span className="text-primary">SPARK</span>
            </h1>
            <p className="text-[10px] text-accent font-bold tracking-widest uppercase mt-0.5">
              Secure Admin Console
            </p>
          </div>

          <div className="w-48 h-1.5 bg-muted-bg rounded-full overflow-hidden mt-6">
            <motion.div
              initial={{ left: "-100%" }}
              animate={{ left: "100%" }}
              transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
              className="relative h-full w-1/2 bg-gradient-to-r from-primary to-accent rounded-full"
            />
          </div>
          <p className="text-[11px] text-muted font-mono mt-1">Bootstrapping core layouts...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-background text-foreground transition-colors duration-300 relative">
      {/* Dynamic Background Glow Elements (Futuristic SaaS) */}
      <div className="fixed top-[-20%] left-[-20%] w-[60%] h-[60%] rounded-full pulse-glow-primary z-0 opacity-10" />
      <div className="fixed bottom-[-20%] right-[-20%] w-[60%] h-[60%] rounded-full pulse-glow-accent z-0 opacity-10" />

      {/* Collapsible Sidebar */}
      <Sidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        isCollapsed={isCollapsed}
        setIsCollapsed={setIsCollapsed}
        isMobileOpen={isMobileOpen}
        setIsMobileOpen={setIsMobileOpen}
      />

      {/* Main Container Wrapper */}
      <div className="flex-1 flex flex-col min-w-0 relative z-10">
        <Navbar
          activeTab={activeTab}
          isDark={isDark}
          setIsDark={setIsDark}
          isMobileOpen={isMobileOpen}
          setIsMobileOpen={setIsMobileOpen}
          notifications={notifications}
          onMarkAllRead={handleMarkAllRead}
          onMarkAsRead={handleMarkAsRead}
          onClearAll={handleClearAllNotifications}
          onRefreshData={handleRefreshData}
          isRefreshing={isRefreshing}
        />

        {/* Console Workspace */}
        <main className="p-4 sm:p-6 space-y-6 flex-1 max-w-[1600px] w-full mx-auto">
          {activeTab === "dashboard" ? (
            <>
              {/* Dashboard Tab Title */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h1 className="text-xl sm:text-2xl font-black text-foreground tracking-tight flex items-center gap-2">
                    Console Telemetry Dashboard
                    <Sparkles className="w-5 h-5 text-accent animate-pulse" />
                  </h1>
                  <p className="text-xs text-muted mt-1 leading-normal">
                    Real-time cloud analytics and operational controls for global schools
                  </p>
                </div>
                <div className="flex gap-2">
                  <button className="px-3.5 py-2 rounded-xl border border-card-border bg-card-bg/25 text-xs text-foreground font-semibold hover:bg-muted-bg cursor-pointer transition-colors flex items-center gap-1.5">
                    <FileSpreadsheet className="w-4 h-4 text-muted" /> Export Reports
                  </button>
                </div>
              </div>

              {/* KPI Analytics Cards */}
              <AnalyticsCards data={cardsData} />

              {/* Recharts Analytics Charts */}
              <AnalyticsCharts />

              {/* Responsive School Table and Audit Activity Side-by-side grid */}
              <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
                <div className="xl:col-span-2">
                  <SchoolTable
                    schools={schools}
                    onAddSchool={handleAddSchool}
                    onEditSchool={handleEditSchool}
                    onDeleteSchool={handleDeleteSchool}
                    onShowToast={triggerToast}
                  />
                </div>
                <div className="xl:col-span-1">
                  <ActivityPanel activities={activities} />
                </div>
              </div>
            </>
          ) : activeTab === "schools" ? (
            <div className="space-y-6">
              <div>
                <h1 className="text-xl sm:text-2xl font-black text-foreground tracking-tight">School Registry Management</h1>
                <p className="text-xs text-muted mt-1 leading-normal">
                  Register, configure plans, operational boundaries and remove school domains.
                </p>
              </div>

              <SchoolTable
                schools={schools}
                onAddSchool={handleAddSchool}
                onEditSchool={handleEditSchool}
                onDeleteSchool={handleDeleteSchool}
                onShowToast={triggerToast}
              />
            </div>
          ) : activeTab === "logout" ? (
            <EmptyStateTab
              title="Logout Initialized"
              subtitle="You have requested to terminate your current Super Admin Console authentication. Please click below to confirm system exit."
              icon={AlertOctagon}
            />
          ) : (
            // Placeholder modular screens for remaining tabs
            <EmptyStateTab
              title={`${activeTab.charAt(0).toUpperCase() + activeTab.slice(1)} Module`}
              subtitle={`This administrative dashboard subsection is currently secured. Mock data is available on the Dashboard and School sections.`}
              icon={Layers}
            />
          )}
        </main>

        {/* Footer info */}
        <footer className="py-4 px-6 border-t border-card-border/40 text-[10px] text-muted text-center font-mono">
          <span>SCHOLARSPARK SUPER ADMIN PLATFORM v2.10.4 // ENCRYPTED ROOT CHANNEL</span>
        </footer>
      </div>

      {/* Floating toast notification panel (AnimatePresence) */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            transition={{ type: "spring", stiffness: 300, damping: 24 }}
            className="fixed bottom-6 right-6 z-50 flex items-center gap-3 p-4 rounded-2xl glass-dropdown border max-w-sm"
          >
            {/* Color accent strip */}
            <span
              className={`w-1.5 h-10 rounded-full flex-shrink-0 ${
                toast.type === "success"
                  ? "bg-success"
                  : toast.type === "warning"
                  ? "bg-warning"
                  : toast.type === "danger"
                  ? "bg-danger"
                  : "bg-primary"
              }`}
            />
            <div className="flex-1 text-xs font-semibold pr-4 leading-normal">
              {toast.message}
            </div>
            <button
              onClick={() => setToast(null)}
              className="text-muted hover:text-foreground cursor-pointer p-1"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
