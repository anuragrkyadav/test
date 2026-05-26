"use client";

import React, { useEffect, useState } from "react";
import { School, CheckCircle2, Users, GraduationCap, DollarSign, AlertTriangle } from "lucide-react";
import { motion } from "framer-motion";

interface CardItem {
  id: string;
  title: string;
  value: number;
  prefix?: string;
  suffix?: string;
  growth: string;
  isPositive: boolean;
  color: "primary" | "accent" | "success" | "warning" | "danger" | "purple";
  icon: React.ElementType;
  sparkline: number[];
}

interface AnalyticsCardsProps {
  data: CardItem[];
}

// Simple CountUp helper
function AnimatedCounter({ value, prefix = "", suffix = "" }: { value: number; prefix?: string; suffix?: string }) {
  const [displayVal, setDisplayVal] = useState(0);

  useEffect(() => {
    let start = 0;
    const end = value;
    if (start === end) {
      setDisplayVal(end);
      return;
    }
    const duration = 1200; // ms
    const increment = Math.ceil(end / (duration / 16));
    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        clearInterval(timer);
        setDisplayVal(end);
      } else {
        setDisplayVal(start);
      }
    }, 16);
    return () => clearInterval(timer);
  }, [value]);

  const formatNumber = (num: number) => {
    if (num >= 1000000) {
      return (num / 1000000).toFixed(1) + "M";
    }
    if (num >= 1000) {
      return (num / 1000).toFixed(1) + "K";
    }
    return num.toLocaleString();
  };

  return (
    <span>
      {prefix}
      {formatNumber(displayVal)}
      {suffix}
    </span>
  );
}

// Sparkline SVG generator
function Sparkline({ data, color }: { data: number[]; color: string }) {
  if (!data || data.length === 0) return null;
  const width = 100;
  const height = 30;
  const max = Math.max(...data);
  const min = Math.min(...data);
  const range = max - min || 1;

  const points = data
    .map((val, index) => {
      const x = (index / (data.length - 1)) * width;
      const y = height - ((val - min) / range) * (height - 6) - 3; // buffer top/bottom
      return `${x},${y}`;
    })
    .join(" ");

  const colorMap = {
    primary: "stroke-primary",
    accent: "stroke-accent",
    success: "stroke-success",
    warning: "stroke-warning",
    danger: "stroke-danger",
    purple: "stroke-purple-500",
  };

  const fillMap = {
    primary: "fill-primary/10",
    accent: "fill-accent/10",
    success: "fill-success/10",
    warning: "fill-warning/10",
    danger: "fill-danger/10",
    purple: "fill-purple-500/10",
  };

  const strokeClass = colorMap[color as keyof typeof colorMap] || "stroke-primary";
  const fillClass = fillMap[color as keyof typeof fillMap] || "fill-primary/10";

  // Create area path
  const fillPoints = `0,${height} ${points} ${width},${height}`;

  return (
    <svg width="100%" height={height} viewBox={`0 0 ${width} ${height}`} className="overflow-visible">
      {/* Area under line */}
      <polygon points={fillPoints} className={fillClass} />
      {/* Sparkline path */}
      <polyline fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" points={points} className={strokeClass} />
      {/* Highlight final point */}
      {data.length > 0 && (
        <circle
          cx={width}
          cy={height - ((data[data.length - 1] - min) / range) * (height - 6) - 3}
          r="3"
          className={`fill-current ${strokeClass.replace("stroke-", "fill-")}`}
        />
      )}
    </svg>
  );
}

export default function AnalyticsCards({ data }: AnalyticsCardsProps) {
  const containerVariants = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: 0.05,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    show: {
      opacity: 1,
      y: 0,
      transition: { type: "spring" as const, stiffness: 260, damping: 25 },
    },
  };

  const getColorClasses = (color: CardItem["color"]) => {
    switch (color) {
      case "primary":
        return {
          iconBg: "bg-primary/10 text-primary border-primary/20",
          glow: "group-hover:shadow-primary/10",
        };
      case "accent":
        return {
          iconBg: "bg-accent/10 text-accent border-accent/20",
          glow: "group-hover:shadow-accent/10",
        };
      case "success":
        return {
          iconBg: "bg-success/10 text-success border-success/20",
          glow: "group-hover:shadow-success/10",
        };
      case "warning":
        return {
          iconBg: "bg-warning/10 text-warning border-warning/20",
          glow: "group-hover:shadow-warning/10",
        };
      case "danger":
        return {
          iconBg: "bg-danger/10 text-danger border-danger/20",
          glow: "group-hover:shadow-danger/10",
        };
      case "purple":
      default:
        return {
          iconBg: "bg-purple-500/10 text-purple-500 border-purple-500/20",
          glow: "group-hover:shadow-purple-500/10",
        };
    }
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="show"
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4"
    >
      {data.map((card) => {
        const Icon = card.icon;
        const themeClasses = getColorClasses(card.color);

        return (
          <motion.div
            key={card.id}
            variants={cardVariants}
            whileHover={{ y: -6, scale: 1.02 }}
            className={`glass-panel rounded-2xl p-4 flex flex-col justify-between relative overflow-hidden group transition-all duration-300 border-card-border hover:shadow-xl ${themeClasses.glow}`}
          >
            {/* Soft decorative background shape */}
            <div className="absolute -top-10 -right-10 w-24 h-24 rounded-full bg-muted-bg/10 blur-xl group-hover:bg-primary/5 transition-colors duration-300" />

            <div className="flex justify-between items-start">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center border ${themeClasses.iconBg}`}>
                <Icon className="w-5 h-5" />
              </div>

              <div
                className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${
                  card.isPositive
                    ? "bg-success/10 border-success/20 text-success"
                    : "bg-danger/10 border-danger/20 text-danger"
                }`}
              >
                {card.growth}
              </div>
            </div>

            <div className="mt-4">
              <p className="text-xs text-muted font-medium tracking-wide uppercase">
                {card.title}
              </p>
              <h3 className="text-2xl font-bold text-foreground mt-0.5 tracking-tight">
                <AnimatedCounter value={card.value} prefix={card.prefix} suffix={card.suffix} />
              </h3>
            </div>

            {/* Sparkline mini-graph widget */}
            <div className="mt-4 w-full h-8 flex items-end">
              <Sparkline data={card.sparkline} color={card.color} />
            </div>
          </motion.div>
        );
      })}
    </motion.div>
  );
}
