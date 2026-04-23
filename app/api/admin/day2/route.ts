import { NextRequest, NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/server";
import { cookies } from "next/headers";

export async function POST(req: NextRequest) {
  const cookieStore = await cookies();
  if (cookieStore.get("admin_auth")?.value !== "1") {
    return NextResponse.json({ error: "인증 필요" }, { status: 401 });
  }

  try {
    const body = await req.json();
    const { participantId, ...rest } = body;

    const supabase = createAdminClient();
    const { error } = await supabase
      .from("day2_assessments")
      .upsert({ participant_id: participantId, ...rest }, { onConflict: "participant_id" });

    if (error) throw error;

    await supabase
      .from("participants")
      .update({ day2_completed_at: new Date().toISOString() })
      .eq("id", participantId);

    return NextResponse.json({ success: true });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: "서버 오류" }, { status: 500 });
  }
}
