const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const allowedTopics = new Set([
  "general",
  "treatment",
  "appointment",
  "other",
]);

type ContactMessage = {
  name: string;
  email: string;
  topic: string;
  message: string;
};

function isContactMessage(value: unknown): value is ContactMessage {
  if (!value || typeof value !== "object") return false;

  return (
    "name" in value &&
    typeof value.name === "string" &&
    "email" in value &&
    typeof value.email === "string" &&
    "topic" in value &&
    typeof value.topic === "string" &&
    "message" in value &&
    typeof value.message === "string"
  );
}

export async function POST(request: Request) {
  const contentLength = Number(request.headers.get("content-length") ?? 0);
  if (contentLength > 16_384) {
    return Response.json(
      { message: "The message is too long to send." },
      { status: 413 },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json(
      { message: "The message could not be read." },
      { status: 400 },
    );
  }

  if (!isContactMessage(body)) {
    return Response.json(
      { message: "Please check the contact form fields." },
      { status: 400 },
    );
  }

  const contactMessage: ContactMessage = {
    name: body.name.trim(),
    email: body.email.trim(),
    topic: body.topic,
    message: body.message.trim(),
  };

  if (
    contactMessage.name.length < 2 ||
    contactMessage.name.length > 100 ||
    contactMessage.email.length > 254 ||
    !emailPattern.test(contactMessage.email) ||
    !allowedTopics.has(contactMessage.topic) ||
    contactMessage.message.length < 10 ||
    contactMessage.message.length > 2000
  ) {
    return Response.json(
      { message: "Please check the contact form fields." },
      { status: 400 },
    );
  }

  const backendBaseUrl = process.env.SPRING_BOOT_API_URL?.trim();
  if (!backendBaseUrl) {
    return Response.json(
      { message: "The studio contact service is not configured." },
      { status: 503 },
    );
  }

  let endpoint: URL;
  try {
    endpoint = new URL(
      "api/v1/contact-messages",
      backendBaseUrl.endsWith("/") ? backendBaseUrl : `${backendBaseUrl}/`,
    );
  } catch {
    console.error("SPRING_BOOT_API_URL is not a valid URL.");
    return Response.json(
      { message: "The studio contact service is not configured correctly." },
      { status: 503 },
    );
  }

  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(contactMessage),
      cache: "no-store",
      signal: AbortSignal.timeout(8000),
    });

    if (!response.ok) {
      console.error(
        `Contact message service returned HTTP ${response.status}.`,
      );
      return Response.json(
        { message: "The studio could not accept the message." },
        { status: 502 },
      );
    }

    return Response.json({ accepted: true });
  } catch (error) {
    console.error("Unable to deliver the contact message to the studio.", error);
    return Response.json(
      { message: "The studio contact service could not be reached." },
      { status: 502 },
    );
  }
}
