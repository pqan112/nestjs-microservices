// Payload của event `QUEUE_TOPICS.INVOICE_SENT` (invoice gửi, mail nhận).
export type InvoiceSentEvent = {
  invoiceId: string
  clientName: string
  clientEmail: string
  fileUrl: string
  paymentUrl: string
}
