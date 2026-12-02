import { Injectable, Logger } from '@nestjs/common'
import { ConfigService } from '@nestjs/config'
import { createTransport, SendMailOptions, Transporter } from 'nodemailer'
import { renderFile } from 'ejs'
import path from 'path'
import { MAIL_CONFIG, MailConfig } from '@common/configuration/mail.config'
import { InvoiceSentEvent } from '@common/interfaces/common'

// Webpack copy src/app/templates vào dist/apps/mail/templates (xem webpack.config.js).
const TEMPLATE_DIR = path.join(__dirname, 'templates')

@Injectable()
export class MailService {
  private readonly logger = new Logger(MailService.name)
  private readonly transporter: Transporter
  private readonly from: string
  private readonly senderName: string

  constructor(config: ConfigService) {
    const { host, port, user, pass, from, senderName } = config.getOrThrow<MailConfig>(MAIL_CONFIG)
    // Port 465 dùng TLS ngay từ đầu; 587 nâng cấp bằng STARTTLS.
    this.transporter = createTransport({
      host,
      port,
      secure: false,
      auth: { user, pass },
    })
    this.from = from
    this.senderName = senderName
  }

  async sendInvoice({ invoiceId, clientName, clientEmail, fileUrl, paymentUrl }: InvoiceSentEvent) {
    const html = await this.render('invoice', {
      invoiceId,
      clientName,
      paymentUrl,
      senderName: this.senderName,
    })

    return this.send({
      to: clientEmail,
      subject: `Invoice ${invoiceId}`,
      html,
      // nodemailer tự tải file từ URL Cloudinary
      attachments: [{ filename: `invoice-${invoiceId}.pdf`, path: fileUrl }],
    })
  }

  // Render template con rồi bọc trong layout chung.
  private async render(template: string, data: Record<string, unknown>) {
    const content = await renderFile(path.join(TEMPLATE_DIR, `${template}.ejs`), data)
    return renderFile(path.join(TEMPLATE_DIR, 'layout.ejs'), { content })
  }

  private async send(options: SendMailOptions) {
    const info = await this.transporter.sendMail({ from: this.from, ...options })
    this.logger.log(`Mail sent to ${options.to}: ${info.messageId}`)
  }
}
