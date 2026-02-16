export function toTextStreamResponse(
  stream: AsyncIterable<unknown>,
): Response {
  const encoder = new TextEncoder()

  const responseStream = new ReadableStream({
    async start(controller) {
      try {
        for await (const event of stream) {
          if (!event || typeof event !== "object") continue
          const typedEvent = event as {
            type?: unknown
            delta?: {
              type?: unknown
              text?: unknown
            }
          }

          if (
            typedEvent.type === "content_block_delta" &&
            typedEvent.delta?.type === "text_delta" &&
            typeof typedEvent.delta.text === "string"
          ) {
            controller.enqueue(encoder.encode(typedEvent.delta.text))
          }
        }
      } catch (error) {
        controller.error(error)
        return
      }

      controller.close()
    },
  })

  return new Response(responseStream, {
    headers: {
      "Cache-Control": "no-cache, no-transform",
      "Content-Type": "text/plain; charset=utf-8",
    },
  })
}
