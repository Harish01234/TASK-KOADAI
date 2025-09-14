"use client";

export default function ListView({ users }) {
  if (!users || users.length === 0) {
    return (
      <p className="text-center text-gray-500 mt-6">
        No users found.
      </p>
    );
  }

  return (
    <div className="w-full max-w-4xl mx-auto space-y-4">
      {users.map((user) => {
        const fullName = `${user?.firstName || ""} ${user?.lastName || ""}`.trim() || "Unknown";
        const role = user?.role ?? "—";
        const isAdmin = role.toLowerCase() === "admin";

        // Age label
        const age = user?.age ?? null;
        const ageLabel =
          typeof age === "number"
            ? age < 30
              ? "Young Explorer"
              : "Experienced Traveler"
            : null;

        // Email privacy
        const rawEmail = user?.email ?? "—";
        const isPrivateEmail =
          rawEmail !== "—" &&
          rawEmail.trim().toLowerCase().endsWith("@x.dummyjson.com");
        const email = isPrivateEmail ? "Private Email" : rawEmail;

        return (
          <div
            key={user.id}
            className={`flex flex-col sm:flex-row items-center justify-between 
                       rounded-lg border bg-white p-4 shadow-sm
                       ${isAdmin ? "border-blue-500" : "border-gray-200"}`}
          >
            {/* User Info */}
            <div className="text-center sm:text-left">
              <p className="font-semibold text-gray-900">{fullName}</p>

              {age && (
                <>
                  <p className="text-sm text-gray-600">Age: {age}</p>
                  <p className="text-xs italic text-gray-500">{ageLabel}</p>
                </>
              )}

              <p className="text-sm text-gray-600">
                Email: {email}
              </p>
              <p className="text-sm text-gray-600">Phone: {user.phone ?? "—"}</p>

              {user.company && (
                <p className="text-sm text-gray-600">
                  Company: {user.company?.name} — {user.company?.title}
                </p>
              )}
            </div>

            {/* Role Badge */}
            <span
              className={`mt-3 sm:mt-0 inline-block rounded-full px-3 py-1 text-xs font-medium border
                ${isAdmin
                  ? "bg-blue-100 border-blue-500 text-blue-700"
                  : "bg-gray-100 border-gray-200 text-gray-700"}`}
            >
              {isAdmin ? "Admin" : role}
            </span>
          </div>
        );
      })}
    </div>
  );
}
