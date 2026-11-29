import { Public } from '@common/decorators/authorizer.decorator'
import { ProcessId } from '@common/decorators/process-id.decorator'
import { ResponseDto } from '@common/interfaces/gateway/response.dto'
import {
  Controller,
  Headers,
  HttpCode,
  HttpStatus,
  Post,
  type RawBodyRequest,
  Req,
} from '@nestjs/common'
import { ApiOperation, ApiTags } from '@nestjs/swagger'
import type { Request } from 'express'
import { ZodResponse } from 'nestjs-zod'
import { StripeWebhookService } from '../services/stripe-webhook.service'

@ApiTags('Webhook')
@Controller('webhook')
export class WebhookController {
  constructor(private readonly stripeWebhookService: StripeWebhookService) {}

  // Authenticated by the Stripe signature, not by a user token.
  @Post('stripe')
  @Public()
  @HttpCode(HttpStatus.OK)
  @ZodResponse({ type: ResponseDto<string> })
  @ApiOperation({ summary: 'Stripe webhook' })
  async stripe(
    @Req() req: RawBodyRequest<Request>,
    @Headers('stripe-signature') signature: string,
    @ProcessId() processId: string
  ) {
    await this.stripeWebhookService.processEvent(req.rawBody, signature, processId)
    return ResponseDto.create<string>({ data: 'received' })
  }
}
