import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { createAdminClient } from "@/lib/supabase/server";

const schema = z.object({
  name: z.string().min(2),
  age: z.number().min(18).max(60),
  contact: z.string().min(10),
  instagram_handle: z.string().optional(),
  job_title: z.string().min(1),
  motivation_text: z.string().min(30),
  problem_text: z.string().min(30),
  consent_privacy: z.literal(true, { error: "개인정보 동의 필요" }),
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const data = schema.parse(body);

    const supabase = createAdminClient();
    const { error } = await supabase.from("applicants").insert({
      name: data.name,
      age: data.age,
      contact: data.contact,
      instagram_handle: data.instagram_handle || null,
      job_title: data.job_title,
      motivation_text: data.motivation_text,
      problem_text: data.problem_text,
      consent_privacy: data.consent_privacy,
      status: "submitted",
    });

    if (error) throw error;

    return NextResponse.json({ success: true });
  } catch (e) {
    if (e instanceof z.ZodError) {
      return NextResponse.json({ error: "입력값을 확인해주세요" }, { status: 400 });
    }
    console.error(e);
    return NextResponse.json({ error: "서버 오류가 발생했습니다" }, { status: 500 });
  }
}
