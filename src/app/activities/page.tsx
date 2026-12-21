
"use client";

import { useEffect, useState } from "react";

type Activity = {
  id: number;
  title: string;
  category: string;
  completed: boolean;
};

const defaultActivities: Activity[] = [
  { id: 1, title: "Fajr Prayer", category: "Spiritual", completed: false },
  { id: 2, title: "Zuhr Prayer", category: "Spiritual", completed: false },
  { id: 3, title: "Asr Prayer", category: "Spiritual", completed: false },
  { id: 4, title: "Maghrib Prayer", category: "Spiritual", completed: false },
  { id: 5, title: "Isha Prayer", category: "Spiritual", completed: false },
  { id: 6, title: "Read Quran", category: "Spiritual", completed: false },
  { id: 7, title: "Exercise", category: "Health", completed: false },
  { id: 8, title: "Healthy Diet", category: "Health", completed: false },
  { id: 9, title: "Drink Enough Water", category: "Health", completed: false },
  { id: 10, title: "Read a Book", category: "Growth", completed: false },
  { id: 11, title: "Coding Practice", category: "Growth", completed: false },
];

const categories = ["All", "Spiritual", "Health", "Growth", "Personal"];

export default function ActivitiesPage() {
  const [activities, setActivities] = useState<Activity[]>(defaultActivities);
  const [filter, setFilter] = useState("All");
  const [newActivity, setNewActivity] = useState("");
  const [newCategory, setNewCategory] = useState("Personal");
  const [date, setDate] = useState("");

  useEffect(() => {
    const today = new Date();
    const localDate = [
      today.getFullYear(),
      String(today.getMonth() + 1).padStart(2, "0"),
      String(today.getDate()).padStart(2, "0"),
    ].join("-");

    setDate(localDate);
  }, []);

  useEffect(() => {
    if (!date) return;

    const saved = localStorage.getItem(`life-activities-${date}`);

    if (saved) {
      try {
        setActivities(JSON.parse(saved));
      } catch {
        setActivities(defaultActivities);
      }
    } else {
      setActivities(defaultActivities);
    }
  }, [date]);

  useEffect(() => {
    if (!date) return;

    localStorage.setItem(
      `life-activities-${date}`,
      JSON.stringify(activities)
    );
  }, [activities, date]);

  const toggleActivity = (id: number) => {
    setActivities((prev) =>
      prev.map((activity) =>
        activity.id === id
          ? { ...activity, completed: !activity.completed }
          : activity
      )
    );
  };

  const addActivity = () => {
    if (!newActivity.trim()) return;

    const activity: Activity = {
      id: Date.now(),
      title: newActivity.trim(),
      category: newCategory,
      completed: false,
    };

    setActivities((prev) => [...prev, activity]);
    setNewActivity("");
  };

  const completed = activities.filter((a) => a.completed).length;
  const percentage = activities.length
    ? Math.round((completed / activities.length) * 100)
    : 0;

  const visibleActivities = activities.filter(
    (a) => filter === "All" || a.category === filter
  );

  return (
    <main className="min-h-screen bg-[#faf9f6] p-6 md:p-10 text-[#303b36]">

      <div className="mb-8">
        <p className="text-sm text-gray-500">Your daily routine</p>
        <h1 className="text-3xl font-semibold mt-2">
          My Activities
        </h1>
        <p className="text-gray-500 mt-2">
          Small steps every day make a big difference.
        </p>
      </div>

      <section className="bg-[#e2eee7] rounded-2xl p-6 mb-8">
        <div className="flex justify-between items-center mb-4">
          <div>
            <p className="text-sm text-gray-600">
              Daily Progress
            </p>
            <h2 className="text-3xl font-semibold mt-1">
              {percentage}%
            </h2>
            <p className="text-sm text-gray-600 mt-1">
              {completed} of {activities.length} activities completed
            </p>
          </div>

          <div className="text-4xl">🌱</div>
        </div>

        <div className="h-3 bg-white rounded-full overflow-hidden">
          <div
            className="h-full bg-[#769b83] rounded-full transition-all"
            style={{ width: `${percentage}%` }}
          />
        </div>
      </section>

      <section className="bg-white border border-[#eeeee9] rounded-2xl p-6 mb-8">
        <h2 className="font-semibold text-lg mb-4">
          Add New Activity
        </h2>

        <div className="flex flex-col md:flex-row gap-3">
          <input
            value={newActivity}
            onChange={(e) => setNewActivity(e.target.value)}
            placeholder="Enter activity name..."
            className="flex-1 border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-[#8eaa96]"
          />

          <select
            value={newCategory}
            onChange={(e) => setNewCategory(e.target.value)}
            className="border border-gray-200 rounded-xl px-4 py-3 bg-white"
          >
            {categories.slice(1).map((category) => (
              <option key={category}>{category}</option>
            ))}
          </select>

          <button
            onClick={addActivity}
            className="bg-[#dce9e0] hover:bg-[#cbded1] rounded-xl px-6 py-3 font-medium"
          >
            + Add Activity
          </button>
        </div>
      </section>

      <section>
        <div className="flex flex-wrap gap-2 mb-6">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setFilter(category)}
              className={`px-5 py-2 rounded-full text-sm transition ${
                filter === category
                  ? "bg-[#dce9e0] text-[#304c3a]"
                  : "bg-white border border-gray-200 text-gray-600"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="bg-white border border-[#eeeee9] rounded-2xl p-5">
          <h2 className="text-lg font-semibold mb-5">
            Today's Checklist
          </h2>

          <div className="space-y-3">
            {visibleActivities.map((activity) => (
              <label
                key={activity.id}
                className="flex items-center gap-4 p-4 rounded-xl bg-[#fafaf8] hover:bg-[#f2f5f1] cursor-pointer"
              >
                <input
                  type="checkbox"
                  checked={activity.completed}
                  onChange={() => toggleActivity(activity.id)}
                  className="w-5 h-5 accent-[#789b83]"
                />

                <div className="flex-1">
                  <p
                    className={`font-medium ${
                      activity.completed
                        ? "line-through text-gray-400"
                        : ""
                    }`}
                  >
                    {activity.title}
                  </p>
                  <p className="text-xs text-gray-400 mt-1">
                    {activity.category}
                  </p>
                </div>

                <span className="text-sm">
                  {activity.completed ? "Completed" : "Pending"}
                </span>
              </label>
            ))}

            {visibleActivities.length === 0 && (
              <p className="text-gray-400 text-center py-8">
                No activities in this category.
              </p>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
