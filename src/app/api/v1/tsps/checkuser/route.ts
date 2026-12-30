import dbConnect from "@/lib/dbConnect";
import { normalizeEmail, requireSignedIn } from "@/lib/requireAuth";
import TspModel from "@/models/TspModel";
import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
    const auth = await requireSignedIn(request);
    if (!auth.ok) return auth.response;

    const sessionEmail =
        typeof auth.token.email === "string" ? auth.token.email.trim() : "";
    if (!sessionEmail) {
        return NextResponse.json(
            { success: false, msg: "Signed-in account has no email" },
            { status: 400 }
        );
    }

    try {
        await dbConnect();
        const data = await request.json().catch(() => ({}));

        if (data?.email && normalizeEmail(data.email) !== sessionEmail) {
            return NextResponse.json(
                {
                    success: false,
                    msg: "You can only check your own signed-in email",
                },
                { status: 403 }
            );
        }

        const existingForm = await TspModel.findOne({ email: sessionEmail });

        if (!existingForm) {
            return NextResponse.json(
                { success: false },
                { status: 404 }
            );
        }

        const getInterestsNo = () => {
            let interestParams = "";
            if (existingForm?.writing === "yes") interestParams += "0";
            if (existingForm?.drawing === "yes") interestParams += "1";
            if (existingForm?.designing === "yes") interestParams += "2";
            if (existingForm?.videoEditingbasic === "yes") interestParams += "3";
            if (existingForm?.videoEditingadvanced === "yes") interestParams += "4";
            if (existingForm?.technology === "yes") interestParams += "5";
            if (existingForm?.photography === "yes") interestParams += "6";
            return interestParams;
        };

        const interestParams = getInterestsNo();

        return NextResponse.json(
            {
                success: true,
                redirectUrl: `/forms/tsp-form/${interestParams}`,
            },
            { status: 200 }
        );
    } catch (error: any) {
        console.error("Error in API:", error);
        return NextResponse.json(
            { success: false, msg: error.message },
            { status: 500 }
        );
    }
}
