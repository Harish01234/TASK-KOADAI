"use client";

import { useState } from "react";
import { useDebounceCallback } from "usehooks-ts";
import { useUsers } from "@/hooks/useUsers";
import UserCard from "@/components/UserCard";
import ListView from "@/components/ListView";

export default function SearchBar() {
  const [value, setValue] = useState("");
  const [role, setRole] = useState("All");
  const [view, setView] = useState("grid"); // grid | list

  const debounced = useDebounceCallback(setValue, 500);
  const { data, loading, error } = useUsers();

  const filteredData = data.filter((user) => {
    const matchesName =
      user.firstName.toLowerCase().includes(value.toLowerCase()) ||
      user.lastName.toLowerCase().includes(value.toLowerCase());

    const matchesRole = role === "All" || user.role.toLowerCase() === role.toLowerCase();

    return matchesName && matchesRole;
  });

  return (
    <div className="flex flex-col items-center min-h-screen bg-gray-50 p-6">
      {/* Search + Filter controls */}
      <div className="flex flex-col sm:flex-row gap-4 w-full max-w-3xl mb-6">
        <input
          type="text"
          defaultValue={value}
          onChange={(event) => debounced(event.target.value)}
          placeholder="Search by name..."
          className="flex-1 px-4 py-2 border border-gray-300 rounded-lg shadow-sm 
                     focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 
                     transition"
        />

        <select
          value={role}
          onChange={(e) => setRole(e.target.value)}
          className="px-4 py-2 border border-gray-300 rounded-lg shadow-sm 
                     focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 
                     transition"
        >
          <option value="All">All</option>
          <option value="admin">Admin</option>
          <option value="user">User</option>
        </select>

        <button
          onClick={() => setView(view === "grid" ? "list" : "grid")}
          className="px-4 py-2 border border-gray-300 rounded-lg shadow-sm 
                     bg-white hover:bg-gray-100 transition"
        >
          {view === "grid" ? "List View" : "Grid View"}
        </button>
      </div>

      {/* Loader */}
      {loading && <p className="text-gray-600">Loading users...</p>}

      {/* Error */}
      {error && <p className="text-red-500">Error: {error}</p>}

      {/* No data */}
      {!loading && filteredData.length === 0 && (
        <p className="mt-4 text-gray-700">
          No results found for "{value}" with role "{role}"
        </p>
      )}

      {/* Cards */}
      {!loading && filteredData.length > 0 && (
        <>
          {view === "grid" ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 w-full">
              {filteredData.map((user) => (
                <UserCard key={user.id} user={user} />
              ))}
            </div>
          ) : (
            <div className="w-full max-w-4xl space-y-4">
              {filteredData.map((user) => (
                <div
                  key={user.id}
                  className="flex flex-col sm:flex-row items-center justify-between 
                             rounded-lg border border-gray-200 bg-white p-4 shadow-sm"
                >
                  <ListView users={[user]} />
                
                </div>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}
