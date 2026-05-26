"use client";

import React, { useState, useMemo } from "react";
import {
  Search,
  Filter,
  Eye,
  Edit2,
  Trash2,
  ChevronLeft,
  ChevronRight,
  Plus,
  X,
  AlertTriangle,
  Mail,
  Phone,
  Calendar,
  Layers,
  CheckCircle,
  AlertCircle,
  HelpCircle,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export interface SchoolItem {
  id: string;
  name: string;
  schoolId: string;
  plan: "Premium Enterprise" | "Standard SaaS" | "Basic Starter";
  status: "Active" | "Pending" | "Suspended";
  students: number;
  teachers: number;
  expiryDate: string;
  email: string;
  phone: string;
}

interface SchoolTableProps {
  schools: SchoolItem[];
  onAddSchool: (school: Omit<SchoolItem, "id">) => void;
  onEditSchool: (school: SchoolItem) => void;
  onDeleteSchool: (id: string) => void;
  onShowToast: (message: string, type: "success" | "warning" | "danger" | "info") => void;
}

export default function SchoolTable({
  schools,
  onAddSchool,
  onEditSchool,
  onDeleteSchool,
  onShowToast,
}: SchoolTableProps) {
  // Filtering & Pagination State
  const [searchTerm, setSearchTerm] = useState("");
  const [planFilter, setPlanFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedSchools, setSelectedSchools] = useState<string[]>([]);
  const itemsPerPage = 5;

  // Modal States
  const [activeModal, setActiveModal] = useState<"none" | "view" | "edit" | "add" | "delete">("none");
  const [currentSchool, setCurrentSchool] = useState<SchoolItem | null>(null);

  // Form States
  const [formName, setFormName] = useState("");
  const [formSchoolId, setFormSchoolId] = useState("");
  const [formPlan, setFormPlan] = useState<SchoolItem["plan"]>("Standard SaaS");
  const [formStatus, setFormStatus] = useState<SchoolItem["status"]>("Active");
  const [formStudents, setFormStudents] = useState(100);
  const [formTeachers, setFormTeachers] = useState(10);
  const [formExpiryDate, setFormExpiryDate] = useState("");
  const [formEmail, setFormEmail] = useState("");
  const [formPhone, setFormPhone] = useState("");

  // Process data with filter/search
  const filteredSchools = useMemo(() => {
    return schools.filter((school) => {
      const matchesSearch =
        school.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        school.schoolId.toLowerCase().includes(searchTerm.toLowerCase()) ||
        school.email.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesPlan = planFilter === "all" || school.plan === planFilter;
      const matchesStatus = statusFilter === "all" || school.status === statusFilter;

      return matchesSearch && matchesPlan && matchesStatus;
    });
  }, [schools, searchTerm, planFilter, statusFilter]);

  // Pagination calculation
  const totalPages = Math.max(1, Math.ceil(filteredSchools.length / itemsPerPage));
  const paginatedSchools = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    return filteredSchools.slice(startIndex, startIndex + itemsPerPage);
  }, [filteredSchools, currentPage]);

  const handlePageChange = (page: number) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  // Row Selection logic
  const handleSelectAll = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.checked) {
      const currentIds = paginatedSchools.map((s) => s.id);
      setSelectedSchools((prev) => Array.from(new Set([...prev, ...currentIds])));
    } else {
      const currentIds = paginatedSchools.map((s) => s.id);
      setSelectedSchools((prev) => prev.filter((id) => !currentIds.includes(id)));
    }
  };

  const handleSelectRow = (id: string, checked: boolean) => {
    if (checked) {
      setSelectedSchools((prev) => [...prev, id]);
    } else {
      setSelectedSchools((prev) => prev.filter((item) => item !== id));
    }
  };

  // Modal actions openers
  const openViewModal = (school: SchoolItem) => {
    setCurrentSchool(school);
    setActiveModal("view");
  };

  const openEditModal = (school: SchoolItem) => {
    setCurrentSchool(school);
    setFormName(school.name);
    setFormSchoolId(school.schoolId);
    setFormPlan(school.plan);
    setFormStatus(school.status);
    setFormStudents(school.students);
    setFormTeachers(school.teachers);
    setFormExpiryDate(school.expiryDate);
    setFormEmail(school.email);
    setFormPhone(school.phone);
    setActiveModal("edit");
  };

  const openAddModal = () => {
    setFormName("");
    setFormSchoolId("SCH-" + Math.floor(1000 + Math.random() * 9000));
    setFormPlan("Standard SaaS");
    setFormStatus("Active");
    setFormStudents(120);
    setFormTeachers(12);
    setFormExpiryDate(new Date(Date.now() + 31536000000).toISOString().split("T")[0]); // 1 year from now
    setFormEmail("");
    setFormPhone("");
    setActiveModal("add");
  };

  const openDeleteModal = (school: SchoolItem) => {
    setCurrentSchool(school);
    setActiveModal("delete");
  };

  // Form Submit Action Handlers
  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName || !formEmail) {
      onShowToast("Name and Email are required parameters.", "warning");
      return;
    }
    onAddSchool({
      name: formName,
      schoolId: formSchoolId,
      plan: formPlan,
      status: formStatus,
      students: formStudents,
      teachers: formTeachers,
      expiryDate: formExpiryDate,
      email: formEmail,
      phone: formPhone,
    });
    setActiveModal("none");
    onShowToast(`Successfully registered ${formName}`, "success");
  };

  const handleEditSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentSchool) return;
    onEditSchool({
      id: currentSchool.id,
      name: formName,
      schoolId: formSchoolId,
      plan: formPlan,
      status: formStatus,
      students: formStudents,
      teachers: formTeachers,
      expiryDate: formExpiryDate,
      email: formEmail,
      phone: formPhone,
    });
    setActiveModal("none");
    onShowToast(`Updated details for ${formName}`, "info");
  };

  const handleDeleteSubmit = () => {
    if (!currentSchool) return;
    onDeleteSchool(currentSchool.id);
    setSelectedSchools((prev) => prev.filter((id) => id !== currentSchool.id));
    setActiveModal("none");
    onShowToast(`Removed ${currentSchool.name} from console`, "danger");
  };

  const handleBulkDelete = () => {
    if (selectedSchools.length === 0) return;
    selectedSchools.forEach((id) => onDeleteSchool(id));
    onShowToast(`Successfully deleted ${selectedSchools.length} schools`, "danger");
    setSelectedSchools([]);
  };

  const getStatusBadge = (status: SchoolItem["status"]) => {
    switch (status) {
      case "Active":
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-success/10 border border-success/20 text-success">
            <CheckCircle className="w-3 h-3" /> Active
          </span>
        );
      case "Pending":
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-warning/10 border border-warning/20 text-warning">
            <AlertCircle className="w-3 h-3" /> Pending
          </span>
        );
      case "Suspended":
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-danger/10 border border-danger/20 text-danger">
            <X className="w-3 h-3" /> Suspended
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-muted-bg border border-card-border text-muted">
            <HelpCircle className="w-3 h-3" /> Unknown
          </span>
        );
    }
  };

  const getPlanBadge = (plan: SchoolItem["plan"]) => {
    switch (plan) {
      case "Premium Enterprise":
        return (
          <span className="px-2 py-0.5 rounded-md text-xs font-bold bg-primary/10 border border-primary/20 text-primary uppercase tracking-wider">
            Premium
          </span>
        );
      case "Standard SaaS":
        return (
          <span className="px-2 py-0.5 rounded-md text-xs font-semibold bg-accent/10 border border-accent/20 text-accent uppercase tracking-wider">
            Standard
          </span>
        );
      case "Basic Starter":
        return (
          <span className="px-2 py-0.5 rounded-md text-xs font-medium bg-purple-500/10 border border-purple-500/20 text-purple-500 uppercase tracking-wider">
            Basic
          </span>
        );
    }
  };

  const isAllSelectedOnPage = useMemo(() => {
    if (paginatedSchools.length === 0) return false;
    return paginatedSchools.every((s) => selectedSchools.includes(s.id));
  }, [paginatedSchools, selectedSchools]);

  return (
    <div className="glass-panel rounded-2xl p-5 border-card-border hover:shadow-lg transition-shadow duration-300">
      {/* Table Action Controls */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 border-b border-card-border">
        <div>
          <h3 className="font-bold text-foreground text-base">Registered Institutions</h3>
          <p className="text-xs text-muted mt-0.5">Manage details, plans, and states of active systems</p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Bulk Delete option */}
          {selectedSchools.length > 0 && (
            <motion.button
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              onClick={handleBulkDelete}
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold bg-danger text-white hover:bg-danger/90 cursor-pointer shadow-md transition-all"
            >
              <Trash2 className="w-4 h-4" />
              <span>Delete Selected ({selectedSchools.length})</span>
            </motion.button>
          )}

          {/* Add School Trigger */}
          <button
            onClick={openAddModal}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold bg-primary text-white hover:bg-primary/95 cursor-pointer shadow-md shadow-primary/20 hover:shadow-lg hover:shadow-primary/30 transition-all"
          >
            <Plus className="w-4 h-4" />
            <span>Register School</span>
          </button>
        </div>
      </div>

      {/* Searching & Filters Panel */}
      <div className="flex flex-wrap items-center gap-3 py-4">
        {/* Search */}
        <div className="relative flex-1 min-w-[240px]">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted" />
          <input
            type="text"
            placeholder="Search school name, ID, or email..."
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setCurrentPage(1);
            }}
            className="w-full pl-9 pr-4 py-2 rounded-xl border border-card-border bg-background/50 hover:bg-background/80 focus:bg-background text-sm text-foreground placeholder:text-muted focus:ring-1 focus:ring-primary focus:border-primary outline-none transition-all"
          />
        </div>

        {/* Plan Filter */}
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-muted" />
          <select
            value={planFilter}
            onChange={(e) => {
              setPlanFilter(e.target.value);
              setCurrentPage(1);
            }}
            className="px-3 py-2 rounded-xl border border-card-border bg-background/50 hover:bg-background text-xs text-foreground outline-none focus:ring-1 focus:ring-primary transition-all cursor-pointer font-medium"
          >
            <option value="all">All Plans</option>
            <option value="Premium Enterprise">Premium Enterprise</option>
            <option value="Standard SaaS">Standard SaaS</option>
            <option value="Basic Starter">Basic Starter</option>
          </select>
        </div>

        {/* Status Filter */}
        <select
          value={statusFilter}
          onChange={(e) => {
            setStatusFilter(e.target.value);
            setCurrentPage(1);
          }}
          className="px-3 py-2 rounded-xl border border-card-border bg-background/50 hover:bg-background text-xs text-foreground outline-none focus:ring-1 focus:ring-primary transition-all cursor-pointer font-medium"
        >
          <option value="all">All Statuses</option>
          <option value="Active">Active</option>
          <option value="Pending">Pending</option>
          <option value="Suspended">Suspended</option>
        </select>
      </div>

      {/* School Database Table */}
      <div className="overflow-x-auto w-full">
        <table className="w-full text-left border-collapse text-xs">
          <thead>
            <tr className="border-b border-card-border text-muted font-bold tracking-wider uppercase bg-muted-bg/30">
              <th className="py-3 px-4 w-10">
                <input
                  type="checkbox"
                  checked={isAllSelectedOnPage}
                  onChange={handleSelectAll}
                  className="rounded border-card-border text-primary focus:ring-primary w-4 h-4 cursor-pointer"
                />
              </th>
              <th className="py-3 px-4">School Details</th>
              <th className="py-3 px-4">School ID</th>
              <th className="py-3 px-4">Plan Model</th>
              <th className="py-3 px-4">Students</th>
              <th className="py-3 px-4">Status</th>
              <th className="py-3 px-4">Expiry Date</th>
              <th className="py-3 px-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {paginatedSchools.length === 0 ? (
              <tr>
                <td colSpan={8} className="py-12 text-center text-muted font-medium">
                  <div className="max-w-xs mx-auto">
                    <p className="text-sm font-semibold">No schools matching your search</p>
                    <p className="text-xs text-muted/80 mt-1">Try relaxing filters or search query terms</p>
                  </div>
                </td>
              </tr>
            ) : (
              paginatedSchools.map((school) => {
                const isSelected = selectedSchools.includes(school.id);

                return (
                  <tr
                    key={school.id}
                    className={`border-b border-card-border/50 hover:bg-muted-bg/20 transition-colors ${
                      isSelected ? "bg-primary/5 hover:bg-primary/10" : ""
                    }`}
                  >
                    <td className="py-3.5 px-4">
                      <input
                        type="checkbox"
                        checked={isSelected}
                        onChange={(e) => handleSelectRow(school.id, e.target.checked)}
                        className="rounded border-card-border text-primary focus:ring-primary w-4 h-4 cursor-pointer"
                      />
                    </td>
                    <td className="py-3.5 px-4 font-bold text-foreground">
                      <div className="flex flex-col">
                        <span className="text-sm">{school.name}</span>
                        <span className="text-[10px] text-muted font-normal mt-0.5 truncate max-w-[200px]">
                          {school.email}
                        </span>
                      </div>
                    </td>
                    <td className="py-3.5 px-4 font-mono font-medium text-muted">
                      {school.schoolId}
                    </td>
                    <td className="py-3.5 px-4">{getPlanBadge(school.plan)}</td>
                    <td className="py-3.5 px-4 font-semibold text-foreground">
                      {school.students.toLocaleString()}
                    </td>
                    <td className="py-3.5 px-4">{getStatusBadge(school.status)}</td>
                    <td className="py-3.5 px-4 text-muted font-medium">{school.expiryDate}</td>
                    <td className="py-3.5 px-4 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          onClick={() => openViewModal(school)}
                          title="View Details"
                          className="p-1.5 rounded-lg hover:bg-muted-bg text-muted hover:text-foreground cursor-pointer transition-colors"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => openEditModal(school)}
                          title="Edit Info"
                          className="p-1.5 rounded-lg hover:bg-muted-bg text-muted hover:text-primary cursor-pointer transition-colors"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => openDeleteModal(school)}
                          title="Delete School"
                          className="p-1.5 rounded-lg hover:bg-muted-bg text-muted hover:text-danger cursor-pointer transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination Footer Controls */}
      {filteredSchools.length > 0 && (
        <div className="flex items-center justify-between pt-4 mt-2 border-t border-card-border/50 text-xs">
          <span className="text-muted font-medium">
            Showing <span className="font-semibold text-foreground">{(currentPage - 1) * itemsPerPage + 1}</span> to{" "}
            <span className="font-semibold text-foreground">
              {Math.min(currentPage * itemsPerPage, filteredSchools.length)}
            </span>{" "}
            of <span className="font-semibold text-foreground">{filteredSchools.length}</span> schools
          </span>

          <div className="flex items-center gap-1.5">
            <button
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage === 1}
              className="p-1.5 rounded-lg border border-card-border hover:bg-muted-bg disabled:opacity-40 disabled:hover:bg-transparent cursor-pointer transition-colors"
            >
              <ChevronLeft className="w-4 h-4 text-foreground" />
            </button>

            {Array.from({ length: totalPages }).map((_, idx) => (
              <button
                key={idx}
                onClick={() => handlePageChange(idx + 1)}
                className={`w-7 h-7 rounded-lg text-xs font-semibold cursor-pointer transition-all ${
                  currentPage === idx + 1
                    ? "bg-primary text-white shadow-md shadow-primary/20"
                    : "border border-card-border hover:bg-muted-bg text-muted hover:text-foreground"
                }`}
              >
                {idx + 1}
              </button>
            ))}

            <button
              onClick={() => handlePageChange(currentPage + 1)}
              disabled={currentPage === totalPages}
              className="p-1.5 rounded-lg border border-card-border hover:bg-muted-bg disabled:opacity-40 disabled:hover:bg-transparent cursor-pointer transition-colors"
            >
              <ChevronRight className="w-4 h-4 text-foreground" />
            </button>
          </div>
        </div>
      )}

      {/* CRUD Overlay Modals (AnimatePresence) */}
      <AnimatePresence>
        {activeModal !== "none" && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveModal("none")}
              className="fixed inset-0 bg-background/70 backdrop-blur-md"
            />

            {/* Modal Content */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              transition={{ type: "spring", stiffness: 280, damping: 25 }}
              className="w-full max-w-lg glass-dropdown rounded-3xl border border-card-border overflow-hidden p-6 z-10 relative flex flex-col gap-4 text-sm"
            >
              {/* Close toggle */}
              <button
                onClick={() => setActiveModal("none")}
                className="absolute top-4 right-4 p-1.5 rounded-lg hover:bg-muted-bg text-muted hover:text-foreground cursor-pointer transition-colors"
              >
                <X className="w-4 h-4" />
              </button>

              {/* 1. VIEW MODAL */}
              {activeModal === "view" && currentSchool && (
                <div>
                  <div className="flex items-center gap-3 pb-4 border-b border-card-border">
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-primary to-accent flex items-center justify-center text-white font-extrabold text-lg shadow-md">
                      {currentSchool.name.substring(0, 2).toUpperCase()}
                    </div>
                    <div>
                      <h4 className="font-extrabold text-foreground text-lg">{currentSchool.name}</h4>
                      <p className="text-xs text-muted font-mono font-medium">{currentSchool.schoolId}</p>
                    </div>
                  </div>

                  <div className="mt-4 space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="p-3 bg-muted-bg/30 border border-card-border/30 rounded-xl">
                        <span className="text-[10px] text-muted uppercase font-bold tracking-wider">Plan Model</span>
                        <div className="mt-1">{getPlanBadge(currentSchool.plan)}</div>
                      </div>
                      <div className="p-3 bg-muted-bg/30 border border-card-border/30 rounded-xl">
                        <span className="text-[10px] text-muted uppercase font-bold tracking-wider">Status State</span>
                        <div className="mt-1">{getStatusBadge(currentSchool.status)}</div>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center gap-2.5 text-xs text-muted">
                        <Mail className="w-4 h-4" />
                        <span className="text-foreground font-medium">{currentSchool.email}</span>
                      </div>
                      <div className="flex items-center gap-2.5 text-xs text-muted">
                        <Phone className="w-4 h-4" />
                        <span className="text-foreground font-medium">{currentSchool.phone}</span>
                      </div>
                      <div className="flex items-center gap-2.5 text-xs text-muted">
                        <Calendar className="w-4 h-4" />
                        <span>Expires on: <strong className="text-foreground font-bold">{currentSchool.expiryDate}</strong></span>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-card-border grid grid-cols-2 gap-4 text-center">
                      <div>
                        <p className="text-xs text-muted">Total Students</p>
                        <p className="text-xl font-black text-foreground mt-0.5">{currentSchool.students.toLocaleString()}</p>
                      </div>
                      <div>
                        <p className="text-xs text-muted">Active Instructors</p>
                        <p className="text-xl font-black text-foreground mt-0.5">{currentSchool.teachers.toLocaleString()}</p>
                      </div>
                    </div>

                    <div className="flex justify-end pt-4 gap-2">
                      <button
                        onClick={() => {
                          setActiveModal("none");
                          openEditModal(currentSchool);
                        }}
                        className="px-4 py-2 border border-card-border hover:bg-muted-bg rounded-xl font-semibold cursor-pointer text-xs transition-colors"
                      >
                        Edit Details
                      </button>
                      <button
                        onClick={() => setActiveModal("none")}
                        className="px-4 py-2 bg-primary text-white hover:bg-primary/95 rounded-xl font-semibold cursor-pointer text-xs transition-all shadow-md shadow-primary/10"
                      >
                        Done
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* 2. EDIT / ADD MODAL */}
              {(activeModal === "edit" || activeModal === "add") && (
                <form onSubmit={activeModal === "edit" ? handleEditSubmit : handleAddSubmit} className="space-y-4">
                  <h4 className="font-extrabold text-foreground text-base pb-2 border-b border-card-border">
                    {activeModal === "edit" ? "Modify Registration" : "Register New Institution"}
                  </h4>

                  <div className="space-y-3">
                    {/* Name */}
                    <div>
                      <label className="text-[10px] uppercase font-bold tracking-wider text-muted">School Name</label>
                      <input
                        type="text"
                        required
                        value={formName}
                        onChange={(e) => setFormName(e.target.value)}
                        placeholder="e.g. Greenwood High School"
                        className="w-full mt-1 px-3.5 py-2 border border-card-border bg-background/50 rounded-xl text-xs text-foreground focus:ring-1 focus:ring-primary focus:border-primary outline-none transition-all"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      {/* ID */}
                      <div>
                        <label className="text-[10px] uppercase font-bold tracking-wider text-muted">School ID</label>
                        <input
                          type="text"
                          required
                          value={formSchoolId}
                          onChange={(e) => setFormSchoolId(e.target.value)}
                          className="w-full mt-1 px-3.5 py-2 border border-card-border bg-background/30 rounded-xl text-xs text-muted font-mono outline-none"
                          disabled={activeModal === "edit"}
                        />
                      </div>

                      {/* Expiry Date */}
                      <div>
                        <label className="text-[10px] uppercase font-bold tracking-wider text-muted">Expiration Date</label>
                        <input
                          type="date"
                          required
                          value={formExpiryDate}
                          onChange={(e) => setFormExpiryDate(e.target.value)}
                          className="w-full mt-1 px-3.5 py-1.5 border border-card-border bg-background/50 rounded-xl text-xs text-foreground focus:ring-1 focus:ring-primary focus:border-primary outline-none transition-all cursor-pointer"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      {/* Plan selection */}
                      <div>
                        <label className="text-[10px] uppercase font-bold tracking-wider text-muted">Pricing Tier</label>
                        <select
                          value={formPlan}
                          onChange={(e) => setFormPlan(e.target.value as SchoolItem["plan"])}
                          className="w-full mt-1 px-3.5 py-2 border border-card-border bg-background/50 rounded-xl text-xs text-foreground focus:ring-1 focus:ring-primary outline-none transition-all cursor-pointer font-medium"
                        >
                          <option value="Premium Enterprise">Premium Enterprise</option>
                          <option value="Standard SaaS">Standard SaaS</option>
                          <option value="Basic Starter">Basic Starter</option>
                        </select>
                      </div>

                      {/* Status */}
                      <div>
                        <label className="text-[10px] uppercase font-bold tracking-wider text-muted">Operational Status</label>
                        <select
                          value={formStatus}
                          onChange={(e) => setFormStatus(e.target.value as SchoolItem["status"])}
                          className="w-full mt-1 px-3.5 py-2 border border-card-border bg-background/50 rounded-xl text-xs text-foreground focus:ring-1 focus:ring-primary outline-none transition-all cursor-pointer font-medium"
                        >
                          <option value="Active">Active</option>
                          <option value="Pending">Pending</option>
                          <option value="Suspended">Suspended</option>
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      {/* Students */}
                      <div>
                        <label className="text-[10px] uppercase font-bold tracking-wider text-muted">Students Count</label>
                        <input
                          type="number"
                          required
                          min={0}
                          value={formStudents}
                          onChange={(e) => setFormStudents(Number(e.target.value))}
                          className="w-full mt-1 px-3.5 py-2 border border-card-border bg-background/50 rounded-xl text-xs text-foreground focus:ring-1 focus:ring-primary focus:border-primary outline-none transition-all"
                        />
                      </div>

                      {/* Teachers */}
                      <div>
                        <label className="text-[10px] uppercase font-bold tracking-wider text-muted">Instructors Count</label>
                        <input
                          type="number"
                          required
                          min={0}
                          value={formTeachers}
                          onChange={(e) => setFormTeachers(Number(e.target.value))}
                          className="w-full mt-1 px-3.5 py-2 border border-card-border bg-background/50 rounded-xl text-xs text-foreground focus:ring-1 focus:ring-primary focus:border-primary outline-none transition-all"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      {/* Email */}
                      <div>
                        <label className="text-[10px] uppercase font-bold tracking-wider text-muted">Primary Email</label>
                        <input
                          type="email"
                          required
                          value={formEmail}
                          onChange={(e) => setFormEmail(e.target.value)}
                          placeholder="admin@school.com"
                          className="w-full mt-1 px-3.5 py-2 border border-card-border bg-background/50 rounded-xl text-xs text-foreground focus:ring-1 focus:ring-primary focus:border-primary outline-none transition-all"
                        />
                      </div>

                      {/* Phone */}
                      <div>
                        <label className="text-[10px] uppercase font-bold tracking-wider text-muted">Support Contact</label>
                        <input
                          type="text"
                          required
                          value={formPhone}
                          onChange={(e) => setFormPhone(e.target.value)}
                          placeholder="+1 (555) 019-99"
                          className="w-full mt-1 px-3.5 py-2 border border-card-border bg-background/50 rounded-xl text-xs text-foreground focus:ring-1 focus:ring-primary focus:border-primary outline-none transition-all"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-end pt-4 gap-2 border-t border-card-border mt-6">
                    <button
                      type="button"
                      onClick={() => setActiveModal("none")}
                      className="px-4 py-2 border border-card-border hover:bg-muted-bg rounded-xl font-semibold cursor-pointer text-xs transition-colors"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="px-5 py-2 bg-primary text-white hover:bg-primary/95 rounded-xl font-semibold cursor-pointer text-xs transition-all shadow-md shadow-primary/10"
                    >
                      {activeModal === "edit" ? "Save Changes" : "Create Registry"}
                    </button>
                  </div>
                </form>
              )}

              {/* 3. DELETE MODAL */}
              {activeModal === "delete" && currentSchool && (
                <div className="text-center p-3">
                  <div className="w-12 h-12 rounded-full bg-danger/10 text-danger flex items-center justify-center mx-auto mb-4 border border-danger/20">
                    <AlertTriangle className="w-6 h-6 animate-pulse" />
                  </div>
                  <h4 className="font-extrabold text-foreground text-base">Terminate Subscription?</h4>
                  <p className="text-xs text-muted mt-2 leading-relaxed">
                    This action will suspend and delete administrative access for{" "}
                    <strong className="text-foreground">{currentSchool.name}</strong> ({currentSchool.schoolId}). This process is irreversible.
                  </p>

                  <div className="flex justify-center gap-3 mt-6">
                    <button
                      onClick={() => setActiveModal("none")}
                      className="px-4 py-2 border border-card-border hover:bg-muted-bg rounded-xl font-semibold cursor-pointer text-xs transition-colors"
                    >
                      Cancel, Keep Active
                    </button>
                    <button
                      onClick={handleDeleteSubmit}
                      className="px-4 py-2 bg-danger text-white hover:bg-danger/90 rounded-xl font-semibold cursor-pointer text-xs transition-all shadow-md shadow-danger/10"
                    >
                      Confirm Deletion
                    </button>
                  </div>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
