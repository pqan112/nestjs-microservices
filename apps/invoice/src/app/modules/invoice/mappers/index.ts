import { CreateInvoiceRequestDto } from '@common/interfaces/gateway/invoice'
import type { CreateCheckoutSessionRequest } from '@common/interfaces/common'
import { CreateInvoice, Invoice } from '@common/schemas/invoice.schema'

export const invoiceRequestMapping = (
  data: CreateInvoiceRequestDto
): Omit<CreateInvoice, 'status'> => ({
  ...data,
  totalAmount: data.items.reduce((total, item) => total + item.total, 0),
  vatAmount: data.items.reduce(
    (total, item) => total + item.unitPrice * item.quantity * (item.vatRate / 100),
    0
  ),
})

export const createCheckoutSessionMapping = (
  invoiceId: string,
  invoice: Invoice
): CreateCheckoutSessionRequest => ({
  invoiceId,
  clientEmail: invoice.client.email,
  lineItems: invoice.items.map((item) => ({ name: item.name, price: item.total, quantity: 1 })),
})
