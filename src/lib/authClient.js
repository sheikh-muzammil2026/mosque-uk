"use client";

import { createAuthClient } from "better-auth/react";
import { adminClient } from "better-auth/client/plugins";
import {
  defaultAc,
  adminAc,
  userAc,
} from "better-auth/plugins/admin/access";
import { API_BASE_URL } from "@/config/siteConfig";

export const authClient = createAuthClient({
  baseURL: API_BASE_URL,
  fetchOptions: {
    credentials: "include",
  },
  plugins: [
    adminClient({
      ac: defaultAc,
      roles: {
        admin: adminAc,
        super_admin: adminAc,
        user: userAc,
      },
    }),
  ],
});

export function hasAdminRole(user) {
  if (!user || typeof user.role !== "string") return false;
  const roles = user.role
    .split(",")
    .map((r) => r.trim().toLowerCase())
    .filter(Boolean);
  return roles.includes("admin") || roles.includes("super_admin");
}
