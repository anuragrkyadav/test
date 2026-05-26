"use client";

import React, { useState, useMemo } from "react";
import { UserPlus, CreditCard, Ticket, ShieldCheck, Activity, Clock } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export interface ActivityItem {
  id: string;
  type: "registration" | "payment" | "ticket" | "login";
  title: string;
  description: string;
  time: string;
  badge?: string;
  badgeType?: "success" | "warning" | "danger" | "info" | "purple";
}

interface ActivityPanelProps {
  activities: ActivityItem[];
}

export default function ActivityPanel({ activities }: ActivityPanelProps) {
  const [filter, setFilter] = useState<"all" | ActivityItem["type"]>("all");

  const filteredActivities = useMemo(() => {
    if (filter === "all") return activities;
    return activities.filter((act) => act.type === filter);
  }, [activities, filter]);

  const getIcon = (type: ActivityItem["type"]) => {
    switch (type) {
      case "registration":
        return <UserPlus className="w-4 h-4 text-success" />;
      case "payment":
        return <CreditCard className="w-4 h-4 text-primary" />;
      case "ticket":
        return <Ticket className="w-4 h-4 text-accent" />;
      case "login":
        return <ShieldCheck className="w-4 h-4 text-warning" />;
      default:
        return <Activity className="w-4 h-4 text-muted" />;
    }
  };

  const getBorderColor = (type: ActivityItem["type"]) => {
    switch (type) {
      case "registration":
        return "border-success/30";
      case "payment":
        return "border-primary/30";
      case "ticket":
        return "border-accent/30";
      case "login":
        return "border-warning/30";
      default:
        return "border-card-border";
    }
  };

  const getBadgeClass = (type?: ActivityItem["badgeType"]) => {
    switch (type) {
      case "success":
        return "bg-success/10 border-success/20 text-success";
      case "warning":
        return "bg-warning/10 border-warning/20 text-warning";
      case "danger":
        return "bg-danger/10 border-danger/20 text-danger";
      case "info":
        return "bg-primary/10 border-primary/20 text-primary";
      case "purple":
        return "bg-purple-500/10 border-purple-500/20 text-purple-500";
      default:
        return "bg-muted-bg border-card-border text-muted";
    }
  };

  const filterTabs: { id: "all" | ActivityItem["type"]; label: string }[] = [
    { id: "all", label: "All Logs" },
    { id: "registration", label: "Registrations" },
    { id: "payment", label: "Payments" },
    { id: "ticket", label: "Tickets" },
    { id: "login", label: "Logins" },
  ];

  return (
    <div className="glass-panel rounded-2xl p-5 border-card-border flex flex-col h-full hover:shadow-lg transition-shadow duration-300">
      <div className="pb-4 border-b border-card-border flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h3 className="font-bold text-foreground text-sm leading-tight flex items-center gap-1.5">
            <Activity className="w-4 h-4 text-primary" />
            <span>Audit Logging telemetry</span>
          </h3>
          <p className="text-[11px] text-muted mt-0.5">Real-time administrator & console events</p>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap gap-1 py-3 border-b border-card-border/40">
        {filterTabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setFilter(tab.id)}
            className={`px-2.5 py-1 rounded-lg text-[10px] font-bold cursor-pointer uppercase transition-all tracking-wide border ${
              filter === tab.id
                ? "bg-primary border-primary text-white shadow-md shadow-primary/15"
                : "bg-transparent border-card-border hover:bg-muted-bg text-muted hover:text-foreground"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Timeline List */}
      <div className="mt-4 flex-1 overflow-y-auto pr-1 space-y-4 relative min-h-[300px]">
        {/* Timeline vertical connector line */}
        {filteredActivities.length > 1 && (
          <div className="absolute left-6.5 top-3.5 bottom-3.5 w-[1px] bg-card-border z-0" />
        )}

        <AnimatePresence initial={false}>
          {filteredActivities.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="py-12 text-center text-xs text-muted"
            >
              <p className="font-semibold">No telemetry matches this filter</p>
              <p className="text-[10px] text-muted/70 mt-1">Activities of this type have not logged recently</p>
            </motion.div>
          ) : (
            filteredActivities.map((act, index) => (
              <motion.div
                key={act.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                transition={{ duration: 0.2, delay: index * 0.03 }}
                className="flex gap-4 relative z-10 group"
              >
                {/* Node icon */}
                <div className="flex-shrink-0">
                  <div className={`w-13 h-13 rounded-2xl bg-background border flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform ${getBorderColor(act.type)}`}>
                    <div className="w-9 h-9 rounded-xl bg-muted-bg/30 flex items-center justify-center">
                      {getIcon(act.type)}
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0 bg-muted-bg/10 group-hover:bg-muted-bg/30 border border-transparent group-hover:border-card-border p-3 rounded-2xl transition-all">
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <h4 className="font-bold text-foreground text-xs">{act.title}</h4>
                    <span className="text-[9px] text-muted flex items-center gap-1 font-mono font-medium">
                      <Clock className="w-3 h-3" />
                      {act.time}
                    </span>
                  </div>
                  <p className="text-[11px] text-muted mt-1 leading-relaxed">{act.description}</p>

                  {act.badge && (
                    <div className="mt-2.5">
                      <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold border tracking-wider uppercase ${getBadgeClass(act.badgeType)}`}>
                        {act.badge}
                      </span>
                    </div>
                  )}
                </div>
              </motion.div>
            ))
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
