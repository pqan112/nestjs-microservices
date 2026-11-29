import { Injectable, Logger } from '@nestjs/common'
import path from 'path'
import type { Invoice } from '@common/schemas/invoice.schema'
import { PdfService } from '../../pdf/services/pdf.service'

@Injectable()
export class InvoicePdfService {
  constructor(private readonly pdfService: PdfService) {}
  private readonly logger = new Logger(InvoicePdfService.name)

  generateInvoicePdf(invoice: Invoice) {
    const templatePath = path.join(__dirname, 'templates', 'invoice.template.ejs')
    const subtotal = invoice.totalAmount - invoice.vatAmount

    this.logger.debug('invoice', invoice)

    return this.pdfService.generatePdfFromEjs(templatePath, {
      client: invoice.client,
      status: invoice.status,
      items: invoice.items,
      vatAmount: invoice.vatAmount,
      totalAmount: invoice.totalAmount,
      subtotal,
    })
  }
}
