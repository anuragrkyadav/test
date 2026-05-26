"use client";

import React, { useState, useEffect } from "react";
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { TrendingUp, School, Activity, PieChart as PieIcon } from "lucide-react";
import { motion } from "framer-motion";

// Hydration fallback
function ChartSkeleton() {
  return (
    <div className="w-full h-[280px] bg-muted-bg/30 animate-pulse rounded-xl flex items-center justify-center border border-card-border/50">
      <div className="text-xs text-muted font-medium">Syncing telemetry data...</div>
    </div>
  );
}

// Custom Glassmorphic Tooltip
const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="glass-dropdown p-3 rounded-xl border border-card-border text-xs leading-normal">
        <p className="font-bold text-foreground mb-1">{label}</p>
        {payload.map((pld: any, index: number) => (
          <div key={index} className="flex items-center justify-between gap-4 mt-1">
            <div className="flex items-center gap-1.5">
              <span
                className="w-2 h-2 rounded-full"
                style={{ backgroundColor: pld.fill || pld.color }}
              />
              <span className="text-muted">{pld.name}</span>
            </div>
            <span className="font-semibold text-foreground">
              {typeof pld.value === "number" && pld.name.includes("Revenue")
                ? `$${pld.value.toLocaleString()}`
                : pld.value}
            </span>
          </div>
        ))}
      </div>
    );
  }
  return null;
};

// Mock data sets
const revenueData = [
  { month: "Jan", "Monthly Revenue": 45000, "Projected": 48000 },
  { month: "Feb", "Monthly Revenue": 52000, "Projected": 50000 },
  { month: "Mar", "Monthly Revenue": 61000, "Projected": 55000 },
  { month: "Apr", "Monthly Revenue": 58000, "Projected": 60000 },
  { month: "May", "Monthly Revenue": 72000, "Projected": 68000 },
  { month: "Jun", "Monthly Revenue": 85000, "Projected": 75000 },
  { month: "Jul", "Monthly Revenue": 98000, "Projected": 85000 },
  { month: "Aug", "Monthly Revenue": 91000, "Projected": 90000 },
  { month: "Sep", "Monthly Revenue": 115000, "Projected": 105000 },
  { month: "Oct", "Monthly Revenue": 128000, "Projected": 120000 },
  { month: "Nov", "Monthly Revenue": 142000, "Projected": 135000 },
  { month: "Dec", "Monthly Revenue": 165000, "Projected": 150000 },
];

const schoolGrowthData = [
  { period: "Q1 25", "Registered": 12, "Active": 10 },
  { period: "Q2 25", "Registered": 18, "Active": 15 },
  { period: "Q3 25", "Registered": 24, "Active": 22 },
  { period: "Q4 25", "Registered": 31, "Active": 28 },
  { period: "Q1 26", "Registered": 42, "Active": 38 },
  { period: "Q2 26", "Registered": 55, "Active": 50 },
];

const userActivityData = [
  { day: "Mon", "Students": 24000, "Teachers": 3200 },
  { day: "Tue", "Students": 28000, "Teachers": 3400 },
  { day: "Wed", "Students": 35000, "Teachers": 4100 },
  { day: "Thu", "Students": 31000, "Teachers": 3800 },
  { day: "Fri", "Students": 27000, "Teachers": 3500 },
  { day: "Sat", "Students": 12000, "Teachers": 1100 },
  { day: "Sun", "Students": 9000, "Teachers": 800 },
];

const subscriptionData = [
  { name: "Premium Enterprise", value: 24, color: "#2563eb" },
  { name: "Standard SaaS", value: 18, color: "#06b6d4" },
  { name: "Basic Starter", value: 8, color: "#a855f7" },
];

export default function AnalyticsCharts() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const containerVariants = {
    hidden: {},
    show: {
      transition: { staggerChildren: 0.1 },
    },
  };

  const chartItemVariants = {
    hidden: { opacity: 0, scale: 0.95, y: 15 },
    show: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: { type: "spring" as const, stiffness: 180, damping: 20 },
    },
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="show"
      className="grid grid-cols-1 lg:grid-cols-3 gap-6"
    >
      {/* 1. Monthly Revenue Area Chart */}
      <motion.div
        variants={chartItemVariants}
        className="glass-panel rounded-2xl p-5 lg:col-span-2 flex flex-col justify-between border-card-border hover:shadow-lg transition-shadow duration-300"
      >
        <div>
          <div className="flex items-center gap-2 mb-1">
            <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary border border-primary/20">
              <TrendingUp className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-bold text-foreground text-sm leading-tight">Monthly Revenue & Projection</h3>
              <p className="text-xs text-muted mt-0.5">Performance tracking across current fiscal period</p>
            </div>
          </div>
        </div>

        <div className="mt-6 w-full h-[280px]">
          {!mounted ? (
            <ChartSkeleton />
          ) : (
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={revenueData} margin={{ top: 10, right: 5, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="var(--primary)" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="var(--primary)" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="colorProj" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="var(--accent)" stopOpacity={0.2} />
                    <stop offset="95%" stopColor="var(--accent)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--chart-grid)" vertical={false} />
                <XAxis
                  dataKey="month"
                  stroke="var(--muted)"
                  fontSize={10}
                  fontWeight={500}
                  tickLine={false}
                  axisLine={false}
                />
                <YAxis
                  stroke="var(--muted)"
                  fontSize={10}
                  fontWeight={500}
                  tickLine={false}
                  axisLine={false}
                  tickFormatter={(v) => `$${v / 1000}k`}
                />
                <Tooltip content={<CustomTooltip />} />
                <Legend
                  verticalAlign="top"
                  align="right"
                  iconType="circle"
                  iconSize={8}
                  wrapperStyle={{ fontSize: "11px", color: "var(--muted)", paddingBottom: "10px" }}
                />
                <Area
                  type="monotone"
                  dataKey="Monthly Revenue"
                  stroke="var(--primary)"
                  strokeWidth={2.5}
                  fillOpacity={1}
                  fill="url(#colorRevenue)"
                />
                <Area
                  type="monotone"
                  dataKey="Projected"
                  stroke="var(--accent)"
                  strokeWidth={1.5}
                  strokeDasharray="4 4"
                  fillOpacity={1}
                  fill="url(#colorProj)"
                />
              </AreaChart>
            </ResponsiveContainer>
          )}
        </div>
      </motion.div>

      {/* 2. Subscription Distribution Pie Chart */}
      <motion.div
        variants={chartItemVariants}
        className="glass-panel rounded-2xl p-5 flex flex-col justify-between border-card-border hover:shadow-lg transition-shadow duration-300"
      >
        <div>
          <div className="flex items-center gap-2 mb-1">
            <div className="w-8 h-8 rounded-lg bg-accent/10 flex items-center justify-center text-accent border border-accent/20">
              <PieIcon className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-bold text-foreground text-sm leading-tight">Subscription Shares</h3>
              <p className="text-xs text-muted mt-0.5">School distribution by plan model</p>
            </div>
          </div>
        </div>

        <div className="mt-6 w-full h-[220px] relative flex items-center justify-center">
          {!mounted ? (
            <ChartSkeleton />
          ) : (
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={subscriptionData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={85}
                  paddingAngle={6}
                  dataKey="value"
                >
                  {subscriptionData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} stroke="var(--card-bg)" strokeWidth={2} />
                  ))}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
              </PieChart>
            </ResponsiveContainer>
          )}
          {mounted && (
            <div className="absolute text-center">
              <p className="text-2xl font-black text-foreground">50</p>
              <p className="text-[10px] text-muted font-bold tracking-widest uppercase">Total Sites</p>
            </div>
          )}
        </div>

        <div className="mt-4 space-y-1.5">
          {subscriptionData.map((item, index) => (
            <div key={index} className="flex items-center justify-between text-xs font-semibold">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }} />
                <span className="text-muted">{item.name}</span>
              </div>
              <span className="text-foreground">{item.value} ({Math.round((item.value / 50) * 100)}%)</span>
            </div>
          ))}
        </div>
      </motion.div>

      {/* 3. School Growth Bar Chart */}
      <motion.div
        variants={chartItemVariants}
        className="glass-panel rounded-2xl p-5 flex flex-col justify-between border-card-border hover:shadow-lg transition-shadow duration-300"
      >
        <div>
          <div className="flex items-center gap-2 mb-1">
            <div className="w-8 h-8 rounded-lg bg-success/10 flex items-center justify-center text-success border border-success/20">
              <School className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-bold text-foreground text-sm leading-tight">School Acquisition Rate</h3>
              <p className="text-xs text-muted mt-0.5">Quarterly registered vs active schools</p>
            </div>
          </div>
        </div>

        <div className="mt-6 w-full h-[240px]">
          {!mounted ? (
            <ChartSkeleton />
          ) : (
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={schoolGrowthData} margin={{ top: 10, right: 5, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--chart-grid)" vertical={false} />
                <XAxis
                  dataKey="period"
                  stroke="var(--muted)"
                  fontSize={10}
                  fontWeight={500}
                  tickLine={false}
                  axisLine={false}
                />
                <YAxis
                  stroke="var(--muted)"
                  fontSize={10}
                  fontWeight={500}
                  tickLine={false}
                  axisLine={false}
                />
                <Tooltip content={<CustomTooltip />} />
                <Legend
                  verticalAlign="top"
                  align="right"
                  iconType="circle"
                  iconSize={8}
                  wrapperStyle={{ fontSize: "11px", color: "var(--muted)", paddingBottom: "10px" }}
                />
                <Bar
                  dataKey="Registered"
                  fill="var(--primary)"
                  radius={[4, 4, 0, 0]}
                  maxBarSize={16}
                />
                <Bar
                  dataKey="Active"
                  fill="var(--accent)"
                  radius={[4, 4, 0, 0]}
                  maxBarSize={16}
                />
              </BarChart>
            </ResponsiveContainer>
          )}
        </div>
      </motion.div>

      {/* 4. User Activity Analytics Area Chart */}
      <motion.div
        variants={chartItemVariants}
        className="glass-panel rounded-2xl p-5 lg:col-span-2 flex flex-col justify-between border-card-border hover:shadow-lg transition-shadow duration-300"
      >
        <div>
          <div className="flex items-center gap-2 mb-1">
            <div className="w-8 h-8 rounded-lg bg-warning/10 flex items-center justify-center text-warning border border-warning/20">
              <Activity className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-bold text-foreground text-sm leading-tight">Daily User Engagements</h3>
              <p className="text-xs text-muted mt-0.5">Active students and teachers logging into the portal</p>
            </div>
          </div>
        </div>

        <div className="mt-6 w-full h-[240px]">
          {!mounted ? (
            <ChartSkeleton />
          ) : (
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={userActivityData} margin={{ top: 10, right: 5, left: -10, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorStudents" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="var(--accent)" stopOpacity={0.25} />
                    <stop offset="95%" stopColor="var(--accent)" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="colorTeachers" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#a855f7" stopOpacity={0.25} />
                    <stop offset="95%" stopColor="#a855f7" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--chart-grid)" vertical={false} />
                <XAxis
                  dataKey="day"
                  stroke="var(--muted)"
                  fontSize={10}
                  fontWeight={500}
                  tickLine={false}
                  axisLine={false}
                />
                <YAxis
                  stroke="var(--muted)"
                  fontSize={10}
                  fontWeight={500}
                  tickLine={false}
                  axisLine={false}
                  tickFormatter={(v) => `${v / 1000}k`}
                />
                <Tooltip content={<CustomTooltip />} />
                <Legend
                  verticalAlign="top"
                  align="right"
                  iconType="circle"
                  iconSize={8}
                  wrapperStyle={{ fontSize: "11px", color: "var(--muted)", paddingBottom: "10px" }}
                />
                <Area
                  type="monotone"
                  dataKey="Students"
                  stroke="var(--accent)"
                  strokeWidth={2}
                  fillOpacity={1}
                  fill="url(#colorStudents)"
                />
                <Area
                  type="monotone"
                  dataKey="Teachers"
                  stroke="#a855f7"
                  strokeWidth={2}
                  fillOpacity={1}
                  fill="url(#colorTeachers)"
                />
              </AreaChart>
            </ResponsiveContainer>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}
