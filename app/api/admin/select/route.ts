import { NextRequest, NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/server";
import { v4 as uuidv4 } from "uuid";
import { cookies } from "next/headers";

export async function POST(req: NextRequest) {
  const cookieStore = await cookies();
  const isAuth = cookieStore.get("admin_auth")?.value === "1";
  if (!isAuth) {
    return NextResponse.json({ error: "인증이 필요합니다" }, { status: 401 });
  }

  try {
    const { applicantId } = await req.json();
    if (!applicantId) return NextResponse.json({ error: "applicantId 필요" }, { status: 400 });

    const supabase = createAdminClient();

    const { data: applicant, error: aErr } = await supabase
      .from("applicants")
      .select("name, status")
      .eq("id", applicantId)
      .single();

    if (aErr || !applicant) {
      return NextResponse.json({ error: "지원자를 찾을 수 없습니다" }, { status: 404 });
    }

    if (applicant.status === "selected") {
      return NextResponse.json({ error: "이미 선발된 지원자입니다" }, { status: 400 });
    }

    const token = uuidv4().replace(/-/g, "");

    const { error: pErr } = await supabase.from("participants").insert({
      applicant_id: applicantId,
      display_name: applicant.name,
      token,
      cohort_label: "1기",
      invited_at: new Date().toISOString(),
    });

    if (pErr) throw pErr;

    await supabase
      .from("applicants")
      .update({ status: "selected" })
      .eq("id", applicantId);

    const baseUrl = process.env.APP_BASE_URL ?? "http://localhost:3000";
    const participantLink = `${baseUrl}/p/${token}`;

    return NextResponse.json({ success: true, participantLink, token });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: "서버 오류" }, { status: 500 });
  }
}
