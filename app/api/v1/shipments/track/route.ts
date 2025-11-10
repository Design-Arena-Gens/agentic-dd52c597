import { NextRequest } from "next/server";

export const GET = async (req: NextRequest) => {
  const url = new URL(req.url);
  const id = url.searchParams.get("id");
  if (!id) {
    return new Response("id required", { status: 400 });
  }
  const stream = new ReadableStream({
    start(controller) {
      const encoder = new TextEncoder();
      let lat = 37 + Math.random();
      let lng = -122 + Math.random();
      let ticks = 0;
      const timer = setInterval(() => {
        lat += (Math.random() - 0.5) * 0.02;
        lng += (Math.random() - 0.5) * 0.02;
        const data = JSON.stringify({ id, lat, lng, at: new Date().toISOString() });
        controller.enqueue(encoder.encode(`data: ${data}\n\n`));
        ticks++;
        if (ticks > 20) {
          clearInterval(timer);
          controller.close();
        }
      }, 1000);
    },
  });
  return new Response(stream, {
    headers: {
      "Content-Type": "text/event-stream",
      "Cache-Control": "no-cache",
      Connection: "keep-alive",
    },
  });
};
