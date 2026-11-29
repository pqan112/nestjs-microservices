# FIX: invoice price mismatch (DB / PDF / Stripe)

## Vấn đề

Stripe thu thiếu VAT so với hóa đơn PDF. Log chạy thật: 2 item (ban phim 100 x2, laptop 100 x1, VAT 10%) → PDF 330, Stripe 300.

Nguyên nhân:

1. `createCheckoutSessionMapping` gửi Stripe `item.unitPrice` (giá chưa VAT).
2. `invoiceRequestMapping` tin `item.total` do FE gửi để tính `totalAmount`, còn `vatAmount` tính riêng ở server. Hai nguồn số liệu khác nhau.
3. `InvoicePdfService` tự tính lại `subtotal` từ `unitPrice * quantity`.

## Đã sửa

Schema/DTO giữ nguyên: FE vẫn gửi `total`, nhưng BE bỏ qua và tính lại.

### `apps/invoice/src/app/modules/invoice/mappers/index.ts`

- `invoiceRequestMapping` tính lại toàn bộ tiền từ `unitPrice`, `quantity`, `vatRate`, làm tròn 2 số lẻ (`round2`):
  - `unitGross = round2(unitPrice * (1 + vatRate / 100))`
  - `total = round2(unitGross * quantity)` (ghi đè `item.total` của FE)
  - `vat = round2(total - unitPrice * quantity)`
  - `totalAmount` = tổng `total`; `vatAmount` = tổng `vat`.
  - Làm tròn đơn giá gồm VAT trước rồi mới nhân số lượng, nên `total` luôn là bội số đúng của đơn giá Stripe.
- `createCheckoutSessionMapping` gửi Stripe:
  - `name`: `${item.name} (VAT: ${item.vatRate}%)`
  - `price`: `round2(item.total / item.quantity)` (đơn giá đã gồm VAT)
  - `quantity`: `item.quantity` (Stripe biết số lượng thật)
  - Tổng Stripe = `totalAmount` = tổng trên PDF.

### `apps/pdf-generator/.../invoice-pdf.service.ts`

- `subtotal = invoice.totalAmount - invoice.vatAmount`, lấy từ số đã lưu thay vì tính lại.

## Lưu ý

- Quy tắc làm tròn VAT đổi sang làm tròn trên đơn giá. Ví dụ unitPrice 0.05, quantity 3, VAT 10%: total 0.18 (trước đó 0.17). Giá thông thường (như 100) không bị ảnh hưởng.
- Hóa đơn đã lưu trước khi sửa vẫn giữ số cũ.
- `StripeService` vẫn dùng `Math.round(price * 100)`, đúng vì price đã làm tròn 2 số lẻ.

## Chưa làm

- `unitPrice` và `vatRate` vẫn lấy từ FE; nên lấy từ product service.
- Zod schema vẫn cho số âm (`quantity`, `unitPrice`, `vatRate` là `z.number()` trần).
- Webhook Stripe: so `amount_total` với `totalAmount` trước khi đặt `PAID`.
- Unit test cho mapper (nhiều item, quantity > 1, vatRate khác nhau, tổng Stripe == `totalAmount`).
- Chưa chạy lại luồng thật: tạo hóa đơn, gửi, so DB / PDF / Stripe Checkout.
