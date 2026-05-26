"use client";

import React, { useState, useEffect, useRef } from "react";
import { Menu, Sun, Moon, Bell, ChevronDown, Shield, User, Settings, LogOut, RefreshCw } from "lucide-react";
import NotificationsDropdown, { NotificationItem } from "./NotificationsDropdown";

interface NavbarProps {
  activeTab: string;
  isDark: boolean;
  setIsDark: (dark: boolean) => void;
  isMobileOpen: boolean;
  setIsMobileOpen: (open: boolean) => void;
  notifications: NotificationItem[];
  onMarkAllRead: () => void;
  onMarkAsRead: (id: string) => void;
  onClearAll: () => void;
  onRefreshData: () => void;
  isRefreshing: boolean;
}

export default function Navbar({
  activeTab,
  isDark,
  setIsDark,
  isMobileOpen,
  setIsMobileOpen,
  notifications,
  onMarkAllRead,
  onMarkAsRead,
  onClearAll,
  onRefreshData,
  isRefreshing,
}: NavbarProps) {
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [systemTime, setSystemTime] = useState("");

  const notificationRef = useRef<HTMLDivElement>(null);
  const profileRef = useRef<HTMLDivElement>(null);

  // Live clock
  useEffect(() => {
    const updateTime = () => {
      const date = new Date();
      setSystemTime(
        date.toLocaleTimeString("en-US", {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: true,
        })
      );
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  // Click outside close
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (notificationRef.current && !notificationRef.current.contains(event.target as Node)) {
        setShowNotifications(false);
      }
      if (profileRef.current && !profileRef.current.contains(event.target as Node)) {
        setShowProfileMenu(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const getBreadcrumb = () => {
    const parts = ["Console"];
    if (activeTab === "dashboard") parts.push("Dashboard");
    else if (activeTab === "schools") parts.push("School Registry");
    else if (activeTab === "users") parts.push("Identity Manager");
    else if (activeTab === "billing") parts.push("Financial Billing");
    else if (activeTab === "analytics") parts.push("Advanced Analytics");
    else if (activeTab === "security") parts.push("Security & Audit");
    else if (activeTab === "settings") parts.push("Global Configuration");
    else parts.push(activeTab.charAt(0).toUpperCase() + activeTab.slice(1));

    return (
      <div className="flex items-center gap-1.5 text-xs font-semibold">
        {parts.map((part, index) => (
          <React.Fragment key={part}>
            {index > 0 && <span className="text-muted">/</span>}
            <span className={index === parts.length - 1 ? "text-foreground font-bold" : "text-muted"}>
              {part}
            </span>
          </React.Fragment>
        ))}
      </div>
    );
  };

  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <header className="sticky top-0 h-16 w-full glass-panel border-b border-card-border px-4 flex items-center justify-between z-40">
      {/* Left items */}
      <div className="flex items-center gap-4">
        {/* Mobile menu trigger */}
        <button
          onClick={() => setIsMobileOpen(!isMobileOpen)}
          className="lg:hidden p-2 rounded-xl hover:bg-muted-bg text-muted hover:text-foreground cursor-pointer transition-colors"
        >
          <Menu className="w-5 h-5" />
        </button>

        {/* Breadcrumbs */}
        <div className="hidden sm:block">{getBreadcrumb()}</div>
      </div>

      {/* Right items */}
      <div className="flex items-center gap-2 sm:gap-3">
        {/* Live system clock */}
        <div className="hidden md:flex items-center gap-1 px-3 py-1.5 rounded-full bg-muted-bg/50 border border-card-border text-[11px] font-mono text-muted">
          <span className="w-1.5 h-1.5 rounded-full bg-success animate-pulse" />
          <span>SYS TIME: {systemTime}</span>
        </div>

        {/* Refresh widget */}
        <button
          onClick={onRefreshData}
          disabled={isRefreshing}
          title="Simulate data sync"
          className="p-2.5 rounded-xl hover:bg-muted-bg text-muted hover:text-foreground border border-card-border hover:border-muted/30 cursor-pointer transition-all flex items-center justify-center disabled:opacity-50"
        >
          <RefreshCw className={`w-4 h-4 ${isRefreshing ? "animate-spin text-primary" : "transition-transform duration-500 hover:rotate-180"}`} />
        </button>

        {/* Theme toggle */}
        <button
          onClick={() => setIsDark(!isDark)}
          className="p-2.5 rounded-xl hover:bg-muted-bg text-muted hover:text-foreground border border-card-border hover:border-muted/30 cursor-pointer transition-all flex items-center justify-center"
        >
          {isDark ? <Sun className="w-4 h-4 text-warning" /> : <Moon className="w-4 h-4 text-primary" />}
        </button>

        {/* Notification Bell with Dropdown */}
        <div className="relative" ref={notificationRef}>
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className={`p-2.5 rounded-xl border hover:bg-muted-bg text-muted hover:text-foreground hover:border-muted/30 cursor-pointer transition-all flex items-center justify-center relative ${
              showNotifications ? "bg-muted-bg border-primary/40 text-primary" : "border-card-border"
            }`}
          >
            <Bell className="w-4 h-4" />
            {unreadCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 w-4.5 h-4.5 bg-danger text-white rounded-full text-[9px] font-bold flex items-center justify-center animate-bounce">
                {unreadCount}
              </span>
            )}
          </button>

          {showNotifications && (
            <div className="absolute right-0 mt-2 origin-top-right">
              <NotificationsDropdown
                notifications={notifications}
                onMarkAllRead={() => {
                  onMarkAllRead();
                  setShowNotifications(false);
                }}
                onMarkAsRead={onMarkAsRead}
                onClearAll={() => {
                  onClearAll();
                  setShowNotifications(false);
                }}
              />
            </div>
          )}
        </div>

        {/* Separator */}
        <span className="w-px h-6 bg-card-border" />

        {/* User profile dropdown */}
        <div className="relative" ref={profileRef}>
          <button
            onClick={() => setShowProfileMenu(!showProfileMenu)}
            className="flex items-center gap-2 p-1.5 rounded-xl hover:bg-muted-bg/50 border border-transparent hover:border-card-border cursor-pointer transition-all"
          >
            <div className="relative">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-primary to-accent text-white font-bold flex items-center justify-center text-xs shadow-md">
                AS
              </div>
              <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-success border-2 border-background" />
            </div>
            <div className="hidden sm:block text-left">
              <p className="text-xs font-semibold text-foreground leading-none">Alex Sterling</p>
              <p className="text-[10px] text-muted leading-none mt-1">Super Admin</p>
            </div>
            <ChevronDown className={`w-3.5 h-3.5 text-muted transition-transform duration-200 ${
              showProfileMenu ? "rotate-180" : ""
            }`} />
          </button>

          {showProfileMenu && (
            <div className="absolute right-0 mt-2 w-56 glass-dropdown rounded-2xl border border-card-border p-2 origin-top-right z-50">
              <div className="px-3 py-2 border-b border-card-border mb-1.5">
                <div className="flex items-center gap-1.5 text-xs text-primary font-bold">
                  <Shield className="w-3.5 h-3.5" />
                  <span>ROOT CONSOLE AUTH</span>
                </div>
                <p className="text-[10px] text-muted mt-0.5 truncate">admin@scholarspark.com</p>
              </div>

              <div className="space-y-0.5">
                <button
                  onClick={() => setShowProfileMenu(false)}
                  className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs text-muted hover:text-foreground hover:bg-muted-bg/50 cursor-pointer transition-colors"
                >
                  <User className="w-4 h-4 text-muted" />
                  <span>My Profile</span>
                </button>
                <button
                  onClick={() => setShowProfileMenu(false)}
                  className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs text-muted hover:text-foreground hover:bg-muted-bg/50 cursor-pointer transition-colors"
                >
                  <Settings className="w-4 h-4 text-muted" />
                  <span>System Config</span>
                </button>
                <div className="w-full border-t border-card-border my-1.5" />
                <button
                  onClick={() => setShowProfileMenu(false)}
                  className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs text-danger hover:bg-danger/10 cursor-pointer transition-all"
                >
                  <LogOut className="w-4 h-4" />
                  <span className="font-medium">Lock Console</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
