"use client";

import { usePathname, useRouter } from "next/navigation";
import { encodeBack, useSession } from "./session";

export function useSignInFirst() {
  const { user } = useSession();
  const router = useRouter();
  const pathname = usePathname();

  const signedIn = Boolean(user?.id);
  const goSignIn = () => router.push(`/auth/login?back=${encodeURIComponent(encodeBack(pathname))}`);

  return { signedIn, goSignIn };
}
