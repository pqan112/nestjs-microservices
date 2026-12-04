import { GRPC_CONFIG } from '@common/configuration/grpc.config'
import { REDIS_CONFIG, RedisConfig } from '@common/configuration/redis.config'
import { TCP_CONFIG, TcpConfig } from '@common/configuration/tcp.config'
import { HTTP_MESSAGE } from '@common/constants/enum/http-message.enum'
import { Injectable } from '@nestjs/common'
import { ConfigService } from '@nestjs/config'
import { GrpcOptions, RedisOptions, TcpClientOptions, Transport } from '@nestjs/microservices'
import {
  HealthCheckService,
  MemoryHealthIndicator,
  MicroserviceHealthIndicator,
} from '@nestjs/terminus'

const MEMORY_HEAP_LIMIT = 150 * 1024 * 1024

@Injectable()
export class HealthService {
  constructor(
    private readonly configService: ConfigService,
    private readonly health: HealthCheckService,
    private readonly memory: MemoryHealthIndicator,
    private readonly microservice: MicroserviceHealthIndicator
  ) {}

  checkMemoryHeap() {
    return this.health.check([() => this.memory.checkHeap('memory_heap', MEMORY_HEAP_LIMIT)])
  }

  // Pings every service registered in the bff config (tcp, grpc namespaces) and redis.
  checkReadiness() {
    const tcpServices = this.configService.getOrThrow<Record<string, TcpConfig>>(TCP_CONFIG)
    const grpcServices =
      this.configService.getOrThrow<Record<string, GrpcOptions['options']>>(GRPC_CONFIG)

    const tcpChecks = Object.entries(tcpServices).map(
      ([key, options]) =>
        () =>
          this.pingTcp(key, options)
    )
    const grpcChecks = Object.entries(grpcServices).map(([key, { url }]) => {
      // url is "host:port" (see createGrpcConfig)
      const [host, port] = (url ?? '').split(':')
      return () => this.pingTcp(key, { host, port: Number(port) })
    })

    return this.health.check([...tcpChecks, ...grpcChecks, () => this.pingRedis()])
  }

  checkStartup() {
    return { status: HTTP_MESSAGE.OK }
  }

  private pingTcp(key: string, options: TcpConfig) {
    return this.microservice.pingCheck<TcpClientOptions>(key, { transport: Transport.TCP, options })
  }

  private pingRedis() {
    const { host, port } = this.configService.getOrThrow<RedisConfig>(REDIS_CONFIG)
    return this.microservice.pingCheck<RedisOptions>('redis', {
      transport: Transport.REDIS,
      options: { host, port },
    })
  }
}
