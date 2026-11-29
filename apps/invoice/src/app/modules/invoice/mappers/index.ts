import { CreateInvoiceRequestDto } from '@common/interfaces/gateway/invoice'
import type { CreateCheckoutSessionRequest } from '@common/interfaces/common'
import { CreateInvoice, Invoice } from '@common/schemas/invoice.schema'

const round2 = (value: number) => Math.round(value * 100) / 100

// Never trust client-sent totals: net, VAT and gross are recomputed per item.
export const invoiceRequestMapping = ({
  items,
  ...data
}: CreateInvoiceRequestDto): Omit<CreateInvoice, 'status'> => {
  const computed = items.map((item) => {
    // Round the gross unit price first so Stripe (unit price x quantity) equals the invoice total.
    const unitGross = round2(item.unitPrice * (1 + item.vatRate / 100))
    const total = round2(unitGross * item.quantity)
    const vat = round2(total - item.unitPrice * item.quantity)
    return { item: { ...item, total }, vat }
  })

  return {
    ...data,
    items: computed.map(({ item }) => item),
    totalAmount: round2(computed.reduce((sum, { item }) => sum + item.total, 0)),
    vatAmount: round2(computed.reduce((sum, { vat }) => sum + vat, 0)),
  }
}

// total = gross unit price x quantity, so the per-unit price is exact and Stripe's sum equals invoice.totalAmount.
export const createCheckoutSessionMapping = (
  invoiceId: string,
  invoice: Invoice
): CreateCheckoutSessionRequest => ({
  invoiceId,
  clientEmail: invoice.client.email,
  lineItems: invoice.items.map((item) => ({
    name: `${item.name} (incl. VAT ${item.vatRate}%)`,
    price: round2(item.total / item.quantity),
    quantity: item.quantity,
  })),
})
