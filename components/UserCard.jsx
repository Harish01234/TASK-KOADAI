"use client";

import Image from "next/image";

export default function UserCard({ user }) {
  const fullName =
    `${user?.firstName || ""} ${user?.lastName || ""}`.trim() || "Unknown";
  const age = user?.age ?? "—";
  const role = user?.role ?? "—";

  // email handling
  const rawEmail = user?.email ?? "—";
  const isPrivateEmail =
    rawEmail !== "—" && rawEmail.trim().toLowerCase().endsWith("@x.dummyjson.com");
  const email = isPrivateEmail ? "Private Email" : rawEmail;

  // conditions
  const isAdmin = role?.toLowerCase() === "admin";
  const ageLabel =
    typeof age === "number" && age < 30
      ? "Young Explorer"
      : "Experienced Traveler";

  return (
    <article
      className={`w-full max-w-sm rounded-2xl border bg-white p-6 shadow-md 
        transition-transform hover:-translate-y-1 hover:shadow-lg hover:bg-amber-100
        ${isAdmin ? "border-blue-500" : "border-gray-200"}`}
    >
      {/* Profile Image */}
      <div className="flex justify-center mb-4">
        <Image
          src={user?.image}
          alt={`${fullName} avatar`}
          width={96}
          height={96}
          className="h-24 w-24 rounded-full object-cover"
        />
      </div>

      {/* Content */}
      <div className="text-center">
        <h3 className="text-lg font-semibold text-gray-900">{fullName}</h3>

        {/* Age */}
        <p className="text-sm text-gray-600 mt-1">Age: {age}</p>
        <p className="text-xs italic text-gray-500">{ageLabel}</p>

        {/* Email */}
        <p className="text-sm text-gray-600 mt-2">
          {isPrivateEmail ? "Email: Private Email" : `Email: ${email}`}
        </p>

        {/* Role badge */}
        <span
          className={`mt-3 inline-block rounded-full px-3 py-1 text-xs font-medium
            ${isAdmin
              ? "bg-blue-100 text-blue-700 border border-blue-500"
              : "bg-gray-100 text-gray-700 border border-gray-200"}`}
        >
          {isAdmin ? "Admin" : role}
        </span>
      </div>
    </article>
  );
}
