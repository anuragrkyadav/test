"use client";

import React from "react";
import {
  LayoutDashboard,
  School,
  Users,
  CreditCard,
  BarChart3,
  ShieldCheck,
  Settings,
  LogOut,
  ChevronLeft,
  ChevronRight,
  GraduationCap,
} from "lucide-react";
import { motion } from "framer-motion";

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  isCollapsed: boolean;
  setIsCollapsed: (collapsed: boolean) => void;
  isMobileOpen: boolean;
  setIsMobileOpen: (open: boolean) => void;
}

export default function Sidebar({
  activeTab,
  setActiveTab,
  isCollapsed,
  setIsCollapsed,
  isMobileOpen,
  setIsMobileOpen,
}: SidebarProps) {
  const menuItems = [
    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    { id: "schools", label: "Schools", icon: School },
    { id: "users", label: "Users", icon: Users },
    { id: "billing", label: "Billing", icon: CreditCard },
    { id: "analytics", label: "Analytics", icon: BarChart3 },
    { id: "security", label: "Security", icon: ShieldCheck },
    { id: "settings", label: "Settings", icon: Settings },
  ];

  const handleTabChange = (tabId: string) => {
    setActiveTab(tabId);
    setIsMobileOpen(false);
  };

  const sidebarVariants = {
    expanded: { width: "260px" },
    collapsed: { width: "80px" },
  };

  return (
    <>
      {/* Mobile Drawer Backdrop */}
      {isMobileOpen && (
        <div
          onClick={() => setIsMobileOpen(false)}
          className="fixed inset-0 bg-background/60 backdrop-blur-sm z-40 lg:hidden"
        />
      )}

      {/* Sidebar Core container */}
      <motion.aside
        variants={sidebarVariants}
        animate={isCollapsed ? "collapsed" : "expanded"}
        transition={{ duration: 0.3, ease: [0.25, 0.8, 0.25, 1] }}
        className={`fixed lg:sticky top-0 left-0 h-screen glass-panel border-r border-card-border flex flex-col justify-between z-50 transition-colors lg:translate-x-0 ${
          isMobileOpen ? "translate-x-0 w-[260px]" : "-translate-x-full lg:translate-x-0"
        }`}
      >
        {/* Brand Header */}
        <div>
          <div className="h-16 flex items-center justify-between px-4 border-b border-card-border">
            <div className="flex items-center gap-3 overflow-hidden">
              <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center flex-shrink-0 shadow-lg shadow-primary/30">
                <GraduationCap className="w-6 h-6 text-white" />
              </div>
              <motion.div
                animate={{ opacity: isCollapsed && !isMobileOpen ? 0 : 1 }}
                transition={{ duration: 0.2 }}
                className="whitespace-nowrap flex flex-col"
              >
                <span className="font-extrabold text-foreground tracking-tight text-sm">
                  SCHOLAR<span className="text-primary">SPARK</span>
                </span>
                <span className="text-[10px] text-accent font-semibold tracking-widest uppercase">
                  SUPER ADMIN
                </span>
              </motion.div>
            </div>

            {/* Collapse toggle (Desktop only) */}
            <button
              onClick={() => setIsCollapsed(!isCollapsed)}
              className="hidden lg:flex w-6 h-6 rounded-md hover:bg-muted-bg text-muted hover:text-foreground items-center justify-center border border-card-border cursor-pointer transition-colors"
            >
              {isCollapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
            </button>
          </div>

          {/* Navigation Links */}
          <nav className="p-3 space-y-1">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;

              return (
                <button
                  key={item.id}
                  onClick={() => handleTabChange(item.id)}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium relative transition-colors cursor-pointer group ${
                    isActive
                      ? "text-primary-foreground font-semibold"
                      : "text-muted hover:text-foreground hover:bg-muted-bg/50"
                  }`}
                >
                  {/* Highlight pill */}
                  {isActive && (
                    <motion.div
                      layoutId="activeIndicator"
                      className="absolute inset-0 bg-primary/10 border-l-[3px] border-primary rounded-xl"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}

                  <div className="relative z-10 flex items-center gap-3 w-full">
                    <Icon
                      className={`w-5 h-5 flex-shrink-0 transition-transform group-hover:scale-110 ${
                        isActive ? "text-primary" : "text-muted"
                      }`}
                    />
                    <motion.span
                      animate={{ opacity: isCollapsed && !isMobileOpen ? 0 : 1 }}
                      transition={{ duration: 0.15 }}
                      className="whitespace-nowrap overflow-hidden text-left"
                    >
                      {item.label}
                    </motion.span>
                  </div>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Sidebar Footer */}
        <div className="p-3 border-t border-card-border">
          <button
            onClick={() => setActiveTab("logout")}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-danger hover:bg-danger/10 hover:text-danger cursor-pointer transition-all group"
          >
            <LogOut className="w-5 h-5 flex-shrink-0 transition-transform group-hover:-translate-x-1" />
            <motion.span
              animate={{ opacity: isCollapsed && !isMobileOpen ? 0 : 1 }}
              transition={{ duration: 0.15 }}
              className="whitespace-nowrap overflow-hidden text-left"
            >
              Log out
            </motion.span>
          </button>
        </div>
      </motion.aside>
    </>
  );
}
