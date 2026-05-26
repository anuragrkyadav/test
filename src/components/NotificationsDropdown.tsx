"use client";

import React from "react";
import { Bell, ShieldAlert, CreditCard, Ticket, UserPlus, Check } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export interface NotificationItem {
  id: string;
  type: "warning" | "security" | "support" | "info";
  title: string;
  description: string;
  time: string;
  read: boolean;
}

interface NotificationsDropdownProps {
  notifications: NotificationItem[];
  onMarkAllRead: () => void;
  onMarkAsRead: (id: string) => void;
  onClearAll: () => void;
}

export default function NotificationsDropdown({
  notifications,
  onMarkAllRead,
  onMarkAsRead,
  onClearAll,
}: NotificationsDropdownProps) {
  const getIcon = (type: NotificationItem["type"]) => {
    switch (type) {
      case "warning":
        return <CreditCard className="w-4 h-4 text-warning" />;
      case "security":
        return <ShieldAlert className="w-4 h-4 text-danger" />;
      case "support":
        return <Ticket className="w-4 h-4 text-accent" />;
      case "info":
        return <UserPlus className="w-4 h-4 text-success" />;
      default:
        return <Bell className="w-4 h-4 text-primary" />;
    }
  };

  const getBg = (type: NotificationItem["type"]) => {
    switch (type) {
      case "warning":
        return "bg-warning/10 border-warning/20";
      case "security":
        return "bg-danger/10 border-danger/20";
      case "support":
        return "bg-accent/10 border-accent/20";
      case "info":
        return "bg-success/10 border-success/20";
      default:
        return "bg-primary/10 border-primary/20";
    }
  };

  return (
    <div className="w-80 md:w-96 glass-dropdown rounded-2xl overflow-hidden border border-card-border p-4 z-50">
      <div className="flex items-center justify-between pb-3 mb-3 border-b border-card-border">
        <div>
          <h4 className="font-semibold text-foreground text-sm">Notifications</h4>
          <p className="text-xs text-muted">
            {notifications.filter((n) => !n.read).length} unread alerts
          </p>
        </div>
        <div className="flex gap-2">
          {notifications.length > 0 && (
            <>
              <button
                onClick={onMarkAllRead}
                className="text-xs text-primary hover:text-primary/80 transition-colors font-medium cursor-pointer"
              >
                Mark all read
              </button>
              <span className="text-card-border text-xs">|</span>
              <button
                onClick={onClearAll}
                className="text-xs text-muted hover:text-foreground transition-colors font-medium cursor-pointer"
              >
                Clear all
              </button>
            </>
          )}
        </div>
      </div>

      <div className="max-h-80 overflow-y-auto space-y-2 pr-1">
        <AnimatePresence initial={false}>
          {notifications.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="py-8 text-center"
            >
              <div className="w-10 h-10 rounded-full bg-muted-bg flex items-center justify-center mx-auto mb-2">
                <Check className="w-5 h-5 text-muted" />
              </div>
              <p className="text-sm text-muted font-medium">All caught up!</p>
              <p className="text-xs text-muted/80 mt-0.5">No notifications to display.</p>
            </motion.div>
          ) : (
            notifications.map((notification) => (
              <motion.div
                key={notification.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.2 }}
                onClick={() => onMarkAsRead(notification.id)}
                className={`p-3 rounded-xl border flex gap-3 transition-all cursor-pointer relative group ${
                  notification.read
                    ? "bg-transparent border-card-border hover:bg-muted-bg/50"
                    : `${getBg(notification.type)} hover:brightness-105 shadow-sm`
                }`}
              >
                <div className="flex-shrink-0 mt-0.5">
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                    notification.read ? "bg-muted-bg" : "bg-background"
                  }`}>
                    {getIcon(notification.type)}
                  </div>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <p className={`text-xs font-semibold truncate ${
                      notification.read ? "text-muted" : "text-foreground"
                    }`}>
                      {notification.title}
                    </p>
                    <span className="text-[10px] text-muted whitespace-nowrap">
                      {notification.time}
                    </span>
                  </div>
                  <p className="text-[11px] text-muted mt-0.5 leading-relaxed line-clamp-2">
                    {notification.description}
                  </p>
                </div>

                {!notification.read && (
                  <span className="absolute top-3 right-3 w-2 h-2 rounded-full bg-primary" />
                )}
              </motion.div>
            ))
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
