import { getAnthropicClient, ANTHROPIC_MODEL } from "@/lib/anthropic";
import { brand } from "@/lib/brand";
import { listings, scoreListing, topMatches, type EstimateInput, type Listing } from "@/lib/listings";

export const runtime = "nodejs";

const LISTING_TYPES: Listing["type"][] = ["아파트", "오피스텔", "단독주택", "상가"];

function parseInput(body: unknown): EstimateInput {
  const b = body as Record<string, unknown>;

  const dong = typeof b.dong === "string" ? b.dong.trim().slice(0, 30) : "";
  const type = LISTING_TYPES.includes(b.type as Listing["type"])
    ? (b.type as Listing["type"])
    : null;
  const pyeong = Number(b.pyeong);
  const rooms = Number(b.rooms);
  const builtYear = Number(b.builtYear);
  const budgetManwon =
    b.budgetManwon === undefined || b.budgetManwon === null ? undefined : Number(b.budgetManwon);

  if (!dong) throw new Error("지역(동)을 입력해주세요.");
  if (!type) throw new Error("매물 종류를 선택해주세요.");
  if (!Number.isFinite(pyeong) || pyeong < 5 || pyeong > 300) throw new Error("평수가 올바르지 않습니다.");
  if (!Number.isFinite(rooms) || rooms < 0 || rooms > 10) throw new Error("방 개수가 올바르지 않습니다.");
  if (!Number.isFinite(builtYear) || builtYear < 1970 || builtYear > new Date().getFullYear())
    throw new Error("건축연도가 올바르지 않습니다.");
  if (budgetManwon !== undefined && (!Number.isFinite(budgetManwon) || budgetManwon < 0))
    throw new Error("예산이 올바르지 않습니다.");

  return { dong, type, pyeong, rooms, builtYear, budgetManwon };
}

function extractJson(text: string): unknown {
  const start = text.indexOf("{");
  const end = text.lastIndexOf("}");
  if (start === -1 || end === -1 || end < start) {
    throw new Error("AI 응답을 해석할 수 없습니다.");
  }
  return JSON.parse(text.slice(start, end + 1));
}

export async function POST(req: Request) {
  let input: EstimateInput;
  try {
    const body = await req.json();
    input = parseInput(body);
  } catch (err) {
    return Response.json(
      { error: err instanceof Error ? err.message : "잘못된 요청입니다." },
      { status: 400 }
    );
  }

  const matches = topMatches(input, 3);

  let client;
  try {
    client = getAnthropicClient();
  } catch (err) {
    return Response.json(
      { error: err instanceof Error ? err.message : "서버 설정 오류입니다." },
      { status: 500 }
    );
  }

  const comparablesText = listings
    .filter((l) => l.dealType === "매매" && l.priceManwon > 0)
    .map(
      (l) =>
        `- ${l.dong} ${l.type} ${l.pyeong}평 (${l.builtYear}년 준공): ${l.priceManwon.toLocaleString()}만원`
    )
    .join("\n");

  const matchesText = matches
    .map(
      (l) =>
        `- id:${l.id} | ${l.title} | ${l.dong} ${l.type} ${l.pyeong}평, 방${l.rooms}개, ${l.builtYear}년 준공, ${l.summary}`
    )
    .join("\n");

  const prompt = `${brand.name}의 AI 시세 추정 요청입니다. 아래 조건과 인근 거래 사례를 바탕으로 추정해주세요.

[고객 입력 조건]
지역: ${input.dong}, 종류: ${input.type}, 평수: ${input.pyeong}평, 방 개수: ${input.rooms}개, 건축연도: ${input.builtYear}년${
    input.budgetManwon ? `, 희망 예산: ${input.budgetManwon.toLocaleString()}만원` : ""
  }

[인근 거래 사례 (만원 단위)]
${comparablesText}

[추천 후보 매물]
${matchesText}

다음 JSON 형식으로만 응답하세요. 다른 텍스트는 포함하지 마세요:
{
  "estimateLowManwon": number,
  "estimateHighManwon": number,
  "reasoning": ["근거 문장1", "근거 문장2", "근거 문장3"],
  "recommendations": [{"id": "추천 후보 매물의 id", "reason": "이 매물을 추천하는 1~2문장 이유"}]
}

reasoning은 위 거래 사례를 근거로 3~5개의 짧은 한국어 문장으로 작성하세요. 확정적인 표현("정확히", "반드시") 대신 추정 표현을 사용하세요. recommendations는 [추천 후보 매물]에 있는 id만 사용하세요.`;

  let raw: string;
  try {
    const message = await client.messages.create({
      model: ANTHROPIC_MODEL,
      max_tokens: 1024,
      messages: [{ role: "user", content: prompt }],
    });
    const block = message.content.find((c) => c.type === "text");
    raw = block && block.type === "text" ? block.text : "";
  } catch {
    return Response.json({ error: "AI 응답을 받아오지 못했습니다. 잠시 후 다시 시도해주세요." }, { status: 502 });
  }

  let parsed: {
    estimateLowManwon: number;
    estimateHighManwon: number;
    reasoning: string[];
    recommendations: { id: string; reason: string }[];
  };

  try {
    parsed = extractJson(raw) as typeof parsed;
  } catch {
    return Response.json({ error: "AI 응답 형식을 해석할 수 없습니다." }, { status: 502 });
  }

  const recommendations = (parsed.recommendations ?? [])
    .map((rec) => {
      const listing = matches.find((m) => m.id === rec.id);
      if (!listing) return null;
      return { listing, matchScore: scoreListing(input, listing), reason: rec.reason };
    })
    .filter((r): r is { listing: Listing; matchScore: number; reason: string } => r !== null);

  return Response.json({
    estimateLowManwon: parsed.estimateLowManwon,
    estimateHighManwon: parsed.estimateHighManwon,
    reasoning: parsed.reasoning ?? [],
    recommendations,
  });
}
