import { ReadPacket, Serializer } from '@nestjs/microservices'
import { context, propagation } from '@opentelemetry/api'

export const TRACE_CARRIER_KEY = '__tracing__'

// Nest TCP has no message headers, so the W3C trace context travels inside the payload
export class TcpTracingSerializer implements Serializer<ReadPacket, ReadPacket> {
  serialize(packet: ReadPacket): ReadPacket {
    const carrier: Record<string, string> = {}
    propagation.inject(context.active(), carrier)

    const isObjectPayload =
      typeof packet.data === 'object' && packet.data !== null && !Array.isArray(packet.data)
    if (!carrier['traceparent'] || !isObjectPayload) {
      return packet
    }

    return { ...packet, data: { ...packet.data, [TRACE_CARRIER_KEY]: carrier } }
  }
}
