import { ConfigService } from '@nestjs/config'
import { LoggerModule } from 'nestjs-pino'
import type { TransportTargetOptions } from 'pino'
import { APP_CONFIG, AppConfig } from '@common/configuration/app.config'
import type { BaseEnv } from '@common/configuration/base.config'
import { getProcessId } from '@common/utils/string.util'

// Dùng: `createLoggerModule('invoice')`. `appName` là label `application` trên Loki để lọc log theo service.
export function createLoggerModule(appName: string) {
  return LoggerModule.forRootAsync({
    inject: [ConfigService],
    useFactory: (config: ConfigService) => {
      const { isDev } = config.getOrThrow<AppConfig>(APP_CONFIG)
      const level = isDev ? 'debug' : 'info'

      // Target không khai báo level sẽ mặc định là 'info', nên gán level cho từng target.
      const targets: TransportTargetOptions[] = [
        isDev
          ? {
              target: 'pino-pretty',
              level,
              options: {
                colorize: true,
                singleLine: true,
                translateTime: 'SYS:standard',
                ignore: 'pid,hostname',
              },
            }
          : // production: JSON ra stdout cho log collector
            { target: 'pino/file', level, options: { destination: 1 } },
      ]

      if (config.get<BaseEnv['ENABLE_LOKI_PUSH']>('ENABLE_LOKI_PUSH')) {
        targets.push({
          target: 'pino-loki',
          level,
          options: {
            host: config.getOrThrow<BaseEnv['LOKI_HOST']>('LOKI_HOST'),
            labels: { application: appName },
          },
        })
      }

      return {
        pinoHttp: {
          level,
          transport: { targets },
          // LoggerMiddleware đã log start/end của mỗi request
          autoLogging: false,
          // Bỏ req/res khỏi mỗi dòng log, chỉ giữ processId để nối các log cùng request.
          serializers: { req: () => undefined, res: () => undefined },
          genReqId: () => getProcessId(),
          customProps: (req) => ({ processId: req.id }),
        },
      }
    },
  })
}
