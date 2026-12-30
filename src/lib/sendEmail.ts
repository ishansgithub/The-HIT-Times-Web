import { getSession } from "next-auth/react";

export const sendSubmissionEmail = async (email: string, name: string) => {
  const session = await getSession();
  const recipient = session?.user?.email || email;

  const response = await fetch("/api/v1/recruitment/email", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      applicantEmail: recipient,
      applicantName: name,
    }),
  });
  if (response.status === 200) {
    return true;
  } else {
    return false;
  }
};