
import { useMemo, useState } from "react";
import { useActivityStore } from "@/store/useActivityStore";
import { getActivityProgress } from "@/lib/activity-utils";
import type { ActivityStatus } from "@/types/activity";

type StatusFilter = "All" | ActivityStatus;

export function useActivityFilters() {
  const activities = useActivityStore((state) => state.activities);

  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("All");

  const filteredActivities = useMemo(() => {
    return activities.filter((activity) => {
      const matchesSearch = activity.title
        .toLowerCase()
        .includes(searchTerm.trim().toLowerCase());

      const matchesStatus =
        statusFilter === "All" ||
        getActivityProgress(activity).status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [activities, searchTerm, statusFilter]);

  return {
    searchTerm,
    setSearchTerm,
    statusFilter,
    setStatusFilter,
    filteredActivities,
  };
}
