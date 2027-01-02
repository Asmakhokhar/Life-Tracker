"use client";
import { useState } from "react";
import { Plus, Search, Target } from "lucide-react";
import GoalsOverview from "./GoalsOverview";
import GoalGrid from "./GoalGrid";
import GoalDialog from "./GoalDialog";
import { useGoalFilters } from "@/hooks/goals/useGoalFilters";
import { useGoalManager } from "@/hooks/goals/useGoalManager";
import { useGoalStore } from "@/store/goals/useGoalStore";
import type { GoalCategory, GoalStatus } from "@/types/goal";

const categories = [
  "All",
  "Personal",
  "Career",
  "Health",
  "Learning",
  "Finance",
  "Other",
];

const statuses = [
  "All",
  "Not Started",
  "In Progress",
  "Completed",
];

export default function GoalsContent() {
  const {
    searchTerm,
    setSearchTerm,
    statusFilter,
    setStatusFilter,
    categoryFilter,
    setCategoryFilter,
    filteredGoals,
  } = useGoalFilters();

  const {
    isDialogOpen,
    selectedGoal,
    goalToDelete,
    handleCreate,
    handleEdit,
    handleClose,
    handleSubmit,
    handleDelete,
    setGoalToDelete,
  } = useGoalManager();

  const toggleMilestone = useGoalStore(
    (state) => state.toggleMilestone,
  );

  const [showDeleteConfirmation, setShowDeleteConfirmation] =
    useState(false);

  const confirmDelete = () => {
    handleDelete();
    setShowDeleteConfirmation(false);
  };

  const requestDelete = (goal: typeof goalToDelete) => {
    if (!goal) return;
    setGoalToDelete(goal);
    setShowDeleteConfirmation(true);
  };

  return (
    <div className="space-y-8">
      {/* Overview */}
      <GoalsOverview />

      {/* Section heading */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-lg font-semibold text-[#343B35]">
            Your Goals
          </h2>
          <p className="mt-1 text-sm text-[#858B85]">
            Keep moving forward, one milestone at a time.
          </p>
        </div>

        <button
          type="button"
          onClick={handleCreate}
          className="flex items-center justify-center gap-2 rounded-xl bg-[#71977C] px-5 py-3 text-sm font-medium text-white transition hover:bg-[#5E8268]"
        >
          <Plus size={17} />
          Create Goal
        </button>
      </div>

      {/* Search */}
      <div className="relative">
        <Search
          size={18}
          className="absolute left-4 top-1/2 -translate-y-1/2 text-[#858B85]"
        />

        <input
          type="search"
          value={searchTerm}
          onChange={(event) => setSearchTerm(event.target.value)}
          placeholder="Search your goals..."
          className="w-full rounded-xl border border-[#E7E5DF] bg-[#FCFBF8] py-3 pl-11 pr-4 text-sm text-[#343B35] outline-none transition placeholder:text-[#A5AAA4] focus:border-[#8AA693]"
        />
      </div>

      {/* Filters */}
      <div className="flex flex-col gap-3 sm:flex-row">
        <select
          value={categoryFilter}
          onChange={(event) =>
            setCategoryFilter(
              event.target.value as "All" | GoalCategory,
            )
          }
          className="rounded-xl border border-[#E7E5DF] bg-[#FCFBF8] px-4 py-2.5 text-sm text-[#343B35] outline-none focus:border-[#8AA693]"
        >
          {categories.map((category) => (
            <option key={category} value={category}>
              {category === "All" ? "All Categories" : category}
            </option>
          ))}
        </select>

        <select
          value={statusFilter}
          onChange={(event) =>
            setStatusFilter(
              event.target.value as "All" | GoalStatus,
            )
          }
          className="rounded-xl border border-[#E7E5DF] bg-[#FCFBF8] px-4 py-2.5 text-sm text-[#343B35] outline-none focus:border-[#8AA693]"
        >
          {statuses.map((status) => (
            <option key={status} value={status}>
              {status === "All" ? "All Statuses" : status}
            </option>
          ))}
        </select>
      </div>

      {/* Goal cards */}
      <GoalGrid
        goals={filteredGoals}
        onEdit={handleEdit}
        onDelete={requestDelete}
        onToggleMilestone={toggleMilestone}
      />

      {/* Create / Edit dialog */}
      <GoalDialog
        isOpen={isDialogOpen}
        goal={selectedGoal}
        onClose={handleClose}
        onSubmit={handleSubmit}
      />

      {/* Delete confirmation */}
      {showDeleteConfirmation && goalToDelete && (
        <div className="fixed inset-0 `z-[60` flex items-center justify-center bg-[#343B35]/40 p-4 backdrop-blur-sm">
          <div className="w-full max-w-sm rounded-2xl border border-[#E7E5DF] bg-[#FCFBF8] p-6 shadow-xl">
            <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-red-50 text-red-500">
              <Target size={22} />
            </div>

            <h3 className="text-lg font-semibold text-[#343B35]">
              Delete this goal?
            </h3>

            <p className="mt-2 text-sm text-[#858B85]">
              Are you sure you want to delete{" "}
              <span className="font-medium text-[#343B35]">
                {goalToDelete.title}
              </span>
              ? This action cannot be undone.
            </p>

            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => {
                  setShowDeleteConfirmation(false);
                  setGoalToDelete(null);
                }}
                className="rounded-xl border border-[#E7E5DF] px-4 py-2.5 text-sm text-[#777F78] hover:bg-[#F7F5F0]"
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={confirmDelete}
                className="rounded-xl bg-red-500 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-red-600"
              >
                Delete Goal
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
