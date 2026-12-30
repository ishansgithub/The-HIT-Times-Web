"use client";

import { useSession } from "next-auth/react";
import { useEffect } from "react";
import type { UseFormSetValue } from "react-hook-form";

/** Keep the form email equal to the signed-in Google email. */
export function useLockedAccountEmail(setValue: UseFormSetValue<any>) {
  const { data: session, status } = useSession();
  const email = session?.user?.email?.trim() ?? "";

  useEffect(() => {
    if (email) {
      setValue("email", email, { shouldValidate: true });
    }
  }, [email, setValue]);

  return { session, status, email };
}
