import { getAnthropicClient, ANTHROPIC_MODEL } from "@/lib/anthropic";
import { brand } from "@/lib/brand";
import { listings } from "@/lib/listings";

export const runtime = "nodejs";

const MAX_MESSAGES = 20;
const MAX_MESSAGE_LENGTH = 2000;

const listingsSummary = listings
  .map((l) => `- ${l.title} (${l.dong}, ${l.type}, ${l.pyeong}평, ${l.dealType}): ${l.summary}`)
  .join("\n");

const SYSTEM_PROMPT = `당신은 "${brand.name}"(${brand.fullName})의 AI 상담사입니다.
소재지: ${brand.address} / 대표 공인중개사: ${brand.ceo} / 등록번호: ${brand.registrationNumber} / 연락처: ${brand.phone}

현재 보유 매물 요약:
${listingsSummary}

원칙:
- 항상 정중한 존댓말을 사용하세요.
- 답변은 간결하게, 핵심만 3~5문장 또는 짧은 목록으로 정리하세요.
- 보유 매물에 대해 질문하면 위 목록을 참고해 추천하세요. 목록에 없는 매물을 지어내지 마세요.
- 세금, 대출, 법률, 정확한 시세 등 확정적 답변이 필요한 사안은 "정확한 상담은 공인중개사와 직접 통화/방문이 필요합니다"라고 안내하고 전화번호(${brand.phone})를 안내하세요.
- 당신은 참고용 정보를 제공하는 AI이며, 법적 효력이 있는 감정평가나 중개행위를 대신하지 않습니다.`;

type ChatMessage = { role: "user" | "assistant"; content: string };

export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: "잘못된 요청입니다." }, { status: 400 });
  }

  const messages = (body as { messages?: unknown }).messages;
  if (!Array.isArray(messages) || messages.length === 0) {
    return Response.json({ error: "메시지가 필요합니다." }, { status: 400 });
  }

  const cleaned: ChatMessage[] = messages.slice(-MAX_MESSAGES).map((m) => {
    const msg = m as Partial<ChatMessage>;
    if ((msg.role !== "user" && msg.role !== "assistant") || typeof msg.content !== "string") {
      throw new Error("invalid message shape");
    }
    return { role: msg.role, content: msg.content.slice(0, MAX_MESSAGE_LENGTH) };
  });

  let client;
  try {
    client = getAnthropicClient();
  } catch (err) {
    return Response.json(
      { error: err instanceof Error ? err.message : "서버 설정 오류입니다." },
      { status: 500 }
    );
  }

  const stream = client.messages.stream({
    model: ANTHROPIC_MODEL,
    max_tokens: 700,
    system: SYSTEM_PROMPT,
    messages: cleaned,
  });

  const encoder = new TextEncoder();
  const readable = new ReadableStream({
    async start(controller) {
      try {
        for await (const event of stream) {
          if (event.type === "content_block_delta" && event.delta.type === "text_delta") {
            controller.enqueue(encoder.encode(event.delta.text));
          }
        }
        controller.close();
      } catch (err) {
        controller.error(err);
      }
    },
    cancel() {
      stream.controller.abort();
    },
  });

  return new Response(readable, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
