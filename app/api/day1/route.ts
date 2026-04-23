import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { createAdminClient } from "@/lib/supabase/server";
import { DAY1_QUESTIONS, calculateScores, generateSummary } from "@/lib/day1-questions";

const schema = z.object({
  token: z.string().min(1),
  answers: z.record(z.string(), z.number().min(1).max(5)),
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { token, answers } = schema.parse(body);

    const supabase = createAdminClient();

    const { data: participant, error: pErr } = await supabase
      .from("participants")
      .select("id, day1_completed_at")
      .eq("token", token)
      .single();

    if (pErr || !participant) {
      return NextResponse.json({ error: "참여자를 찾을 수 없습니다" }, { status: 404 });
    }

    const validCodes = new Set(DAY1_QUESTIONS.map((q) => q.code));
    const rows = Object.entries(answers)
      .filter(([code]) => validCodes.has(code))
      .map(([question_code, answer_value]) => ({
        participant_id: participant.id,
        question_code,
        answer_value,
      }));

    const { error: aErr } = await supabase
      .from("day1_answers")
      .upsert(rows, { onConflict: "participant_id,question_code" });

    if (aErr) throw aErr;

    const scores = calculateScores(answers);
    const summary = generateSummary(scores);

    const { error: sErr } = await supabase.from("day1_scores").upsert(
      {
        participant_id: participant.id,
        self_image_distortion_score: scores.self_image,
        external_validation_score: scores.external_validation,
        avoidance_score: scores.avoidance,
        self_discrepancy_score: scores.self_discrepancy,
        consumption_motive_score: scores.consumption,
        summary_text: summary,
        raw_json: scores,
      },
      { onConflict: "participant_id" }
    );

    if (sErr) throw sErr;

    await supabase
      .from("participants")
      .update({ day1_completed_at: new Date().toISOString() })
      .eq("id", participant.id);

    return NextResponse.json({ success: true });
  } catch (e) {
    if (e instanceof z.ZodError) {
      return NextResponse.json({ error: "입력값 오류" }, { status: 400 });
    }
    console.error(e);
    return NextResponse.json({ error: "서버 오류" }, { status: 500 });
  }
}
