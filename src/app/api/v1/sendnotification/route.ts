import { NextRequest } from "next/server";
import admin from "@/lib/firebase";
import { requireAdmin } from "@/lib/requireAuth";

export async function POST(request: NextRequest) {
  const auth = await requireAdmin(request);
  if (!auth.ok) return auth.response;

  try {
    const data = await request.json();

    const title = data.title;
    const body = data.body;
    const imageURL = data.imageURL;
    const postId = data.postId || "";
    const notificationType = "POST";

    const message = {
      topic: "live_notification",
      notification: { title, body, image: imageURL },
      data: { postId: postId.toString(), type: notificationType },
    };

    const response = await admin.messaging().send(message);
    return Response.json(
      { success: true, msg: "Notification Sent", id: response },
      { status: 200 }
    );
  } catch (error: any) {
    console.error("Error while sending notification:", error.message);
    return Response.json({ success: false, msg: error.message }, { status: 400 });
  }
}
