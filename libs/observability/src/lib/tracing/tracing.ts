import { getNodeAutoInstrumentations } from '@opentelemetry/auto-instrumentations-node'
import { NodeSDK } from '@opentelemetry/sdk-node'

// Exports traces over OTLP HTTP to OTEL_EXPORTER_OTLP_ENDPOINT (default http://localhost:4318, Tempo)
export const initTracing = (serviceName: string) => {
  const sdk = new NodeSDK({
    serviceName,
    instrumentations: [getNodeAutoInstrumentations()],
    // traces only: metrics go through Prometheus, logs through Loki
    metricReaders: [],
    logRecordProcessors: [],
  })
  sdk.start()

  // once: Nest enableShutdownHooks re-sends the signal after closing the app; a lingering listener would keep the process alive
  process.once('SIGTERM', () => void sdk.shutdown())
}
