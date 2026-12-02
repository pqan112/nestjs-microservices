import { Controller } from '@nestjs/common'
import { EventPattern, Payload } from '@nestjs/microservices'
import { QUEUE_TOPICS } from '@common/constants/enum/queue.enum'
import { InvoiceSentEvent } from '@common/interfaces/common'
import { MailService } from '../services/mail.service'

@Controller()
export class MailController {
  constructor(private readonly mailService: MailService) {}

  @EventPattern(QUEUE_TOPICS.INVOICE_SENT)
  invoiceSent(@Payload() payload: InvoiceSentEvent) {
    return this.mailService.sendInvoice(payload)
  }
}
