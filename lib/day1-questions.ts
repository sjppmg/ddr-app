export type Question = {
  code: string;
  text: string;
  domain: "self_image" | "external_validation" | "avoidance" | "self_discrepancy" | "consumption";
  reverse?: boolean;
};

export const DAY1_QUESTIONS: Question[] = [
  // Self Image Distortion (6문항)
  { code: "SI01", text: "거울 속 내 모습이 실제보다 더 못나 보인다고 느낀다.", domain: "self_image" },
  { code: "SI02", text: "예전에는 더 매력적이었는데 지금은 아닌 것 같다.", domain: "self_image" },
  { code: "SI03", text: "내가 생각하는 내 외모와 타인이 보는 내 외모가 많이 다를 것 같다.", domain: "self_image" },
  { code: "SI04", text: "잘 찍힌 사진 속 나와 일상의 나가 다른 사람처럼 느껴진다.", domain: "self_image" },
  { code: "SI05", text: "내 외모에 대해 객관적으로 판단하기 어렵다.", domain: "self_image" },
  { code: "SI06", text: "나의 신체적 특징 중 마음에 드는 부분보다 싫은 부분이 더 쉽게 눈에 띈다.", domain: "self_image" },

  // External Validation (6문항)
  { code: "EV01", text: "친구나 가족이 특정 스타일이 어울린다고 하면 더 구매하고 싶어진다.", domain: "external_validation" },
  { code: "EV02", text: "인플루언서나 유명인이 착용한 제품은 신뢰가 더 간다.", domain: "external_validation" },
  { code: "EV03", text: "타인의 반응에 따라 내 스타일에 대한 확신이 달라진다.", domain: "external_validation" },
  { code: "EV04", text: "혼자 구매를 결정하기 전에 누군가의 의견을 꼭 들어야 안심된다.", domain: "external_validation" },
  { code: "EV05", text: "칭찬을 받은 아이템은 더 자주 착용하게 된다.", domain: "external_validation" },
  { code: "EV06", text: "내 취향보다 타인이 좋아할 것 같은 스타일을 우선시하는 경우가 많다.", domain: "external_validation" },

  // Avoidance Pattern (6문항)
  { code: "AV01", text: "새로운 스타일을 시도하고 싶지만 실패가 두려워 결국 안 한다.", domain: "avoidance" },
  { code: "AV02", text: "쇼핑 후 어울리지 않는다고 느껴도 반품하지 않고 그냥 두는 편이다.", domain: "avoidance" },
  { code: "AV03", text: "스타일 변화를 주고 싶을 때 주변의 눈치가 신경 쓰인다.", domain: "avoidance" },
  { code: "AV04", text: "내가 좋아하는 스타일과 내가 소화할 수 있는 스타일이 다르다고 생각한다.", domain: "avoidance" },
  { code: "AV05", text: "나에게 잘 어울리지 않을 것 같아서 처음부터 시도하지 않는 스타일이 있다.", domain: "avoidance" },
  { code: "AV06", text: "옷차림에 대한 타인의 부정적 반응이 두려워 무난한 선택을 한다.", domain: "avoidance" },

  // Self Discrepancy (6문항)
  { code: "SD01", text: "내가 원하는 이미지와 현재 나의 모습 사이에 큰 차이가 있다.", domain: "self_discrepancy" },
  { code: "SD02", text: "이상적인 나의 외모를 구체적으로 상상해본 적이 있다.", domain: "self_discrepancy" },
  { code: "SD03", text: "외모에 대한 나의 기대치와 현실 사이에서 자주 실망감을 느낀다.", domain: "self_discrepancy" },
  { code: "SD04", text: "내가 좋아하는 스타일이 나에게는 어울리지 않는다고 느낀다.", domain: "self_discrepancy" },
  { code: "SD05", text: "나만의 스타일이나 뷰티 정체성이 없다고 느낀다.", domain: "self_discrepancy" },
  { code: "SD06", text: "내가 되고 싶은 이미지를 명확히 말하기 어렵다.", domain: "self_discrepancy" },

  // Consumption Motive (6문항)
  { code: "CM01", text: "기분 전환이 필요할 때 뷰티/패션 제품을 구매하는 경향이 있다.", domain: "consumption" },
  { code: "CM02", text: "구매 후 기대했던 것만큼 만족스럽지 않은 경우가 많다.", domain: "consumption" },
  { code: "CM03", text: "내 소비 패턴을 돌아보면 충동적인 편이라고 생각한다.", domain: "consumption" },
  { code: "CM04", text: "유행이 지나면 후회스러운 구매를 했다고 느낀다.", domain: "consumption" },
  { code: "CM05", text: "나에게 정말 잘 어울리는 아이템이 무엇인지 잘 모르겠다.", domain: "consumption" },
  { code: "CM06", text: "뷰티/스타일에 소비하는 돈에 비해 결과가 만족스럽지 않다.", domain: "consumption" },
];

export const DOMAIN_LABELS: Record<Question["domain"], string> = {
  self_image: "자기 이미지 인식",
  external_validation: "외부 평가 의존",
  avoidance: "회피/방어 패턴",
  self_discrepancy: "욕망-자기 불일치",
  consumption: "소비 동기/패턴",
};

export function calculateScores(answers: Record<string, number>) {
  const domains: Question["domain"][] = [
    "self_image", "external_validation", "avoidance", "self_discrepancy", "consumption"
  ];

  const scores: Record<string, number> = {};
  for (const domain of domains) {
    const qs = DAY1_QUESTIONS.filter((q) => q.domain === domain);
    const values = qs.map((q) => answers[q.code] ?? 0).filter((v) => v > 0);
    scores[domain] = values.length > 0
      ? Math.round((values.reduce((a, b) => a + b, 0) / (values.length * 5)) * 100)
      : 0;
  }
  return scores;
}

export function generateSummary(scores: Record<string, number>): string {
  const max = Object.entries(scores).sort((a, b) => b[1] - a[1])[0];
  const label = DOMAIN_LABELS[max[0] as Question["domain"]];
  return `당신은 특히 '${label}' 영역에서 강한 패턴을 보이고 있어요. 이 영역을 집중적으로 다루면 나만의 기준을 만드는 데 큰 도움이 됩니다.`;
}
