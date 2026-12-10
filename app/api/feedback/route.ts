const maxBodyBytes = 32 * 1024;
const validationMessages = {
  name: "Enter a name of up to 100 characters.",
  email: "Enter a valid email address.",
  category: "Choose a feedback category.",
  feedback: "Enter feedback of up to 5,000 characters.",
  turnstileToken: "Complete the security check again.",
};

type WorkerResult = {
  ok?: boolean;
  details?: Record<string, unknown>;
  retryAfterSeconds?: number;
};

function feedbackResponse(body: Record<string, unknown>, status = 200) {
  return Response.json(body, { status, headers: { "Cache-Control": "no-store" } });
}

async function readFeedbackBody(stream: ReadableStream<Uint8Array>) {
  const reader = stream.getReader();
  const decoder = new TextDecoder();
  let size = 0;
  let body = "";

  try {
    for (;;) {
      const { done, value } = await reader.read();
      if (done) return body + decoder.decode();

      size += value.byteLength;
      if (size > maxBodyBytes) {
        await reader.cancel();
        return null;
      }
      body += decoder.decode(value, { stream: true });
    }
  } finally {
    reader.releaseLock();
  }
}

export async function POST(request: Request) {
  const endpoint = process.env.TEMPO_FEEDBACK_API_URL?.trim();
  if (!endpoint) return feedbackResponse({ ok: false }, 503);

  const contentType = request.headers.get("content-type")?.split(";")[0]?.trim().toLowerCase();
  if (contentType !== "application/json") return feedbackResponse({ ok: false }, 415);
  if (!request.body) return feedbackResponse({ ok: false }, 400);

  const body = await readFeedbackBody(request.body).catch(() => undefined);
  if (body === null) return feedbackResponse({ ok: false }, 413);
  if (!body) return feedbackResponse({ ok: false }, 400);

  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body,
      cache: "no-store",
      redirect: "error",
      signal: AbortSignal.timeout(15_000),
    });
    const result = await response.json().catch(() => null) as WorkerResult | null;

    if (response.ok && result?.ok === true) return feedbackResponse({ ok: true });

    if (response.status === 400) {
      const details = Object.fromEntries(
        Object.entries(validationMessages).filter(([field]) => result?.details?.[field]),
      );
      return feedbackResponse({ ok: false, details }, 400);
    }

    if (response.status === 429) {
      const retryAfterSeconds = result?.retryAfterSeconds;
      if (typeof retryAfterSeconds === "number" && Number.isSafeInteger(retryAfterSeconds) && retryAfterSeconds > 0) {
        return Response.json({ ok: false, retryAfterSeconds }, {
          status: 429,
          headers: { "Cache-Control": "no-store", "Retry-After": String(retryAfterSeconds) },
        });
      }
      return feedbackResponse({ ok: false }, 429);
    }

    if (response.status === 403 || response.status === 413) {
      return feedbackResponse({ ok: false }, response.status);
    }
  } catch {
    return feedbackResponse({ ok: false }, 502);
  }

  return feedbackResponse({ ok: false }, 502);
}
