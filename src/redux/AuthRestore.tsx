"use client";

import { useEffect } from "react";
import { useRefreshTokenMutation } from "./features/auth/authApi";
import { selectAccessToken } from "./features/auth/authSlice";
import { useAppSelector } from "./hooks";
import { signOut, useSession } from "@/shared/libs/session";

export function AuthRestore() {
  const { user } = useSession();
  const token = useAppSelector(selectAccessToken);
  const [refresh] = useRefreshTokenMutation();
  const signedIn = Boolean(user?.id);

  useEffect(() => {
    if (!signedIn || token) return;
    refresh()
      .unwrap()
      .catch((problem: { status?: unknown }) => {
        if (problem.status === 401 || problem.status === 403 || problem.status === 404) signOut();
      });
  }, [signedIn, token, refresh]);

  return null;
}
