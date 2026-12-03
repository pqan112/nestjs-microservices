export enum SAGA_TYPE {
  SEND_INVOICE = 'send_invoice',
}

export enum SEND_INVOICE_STEP {
  GENERATE_PDF = 'generate_pdf',
  UPLOAD_FILE = 'upload_file',
  CREATE_PAYMENT = 'create_payment',
  UPDATE_INVOICE = 'update_invoice',
}

// Dùng chung cho cả saga và từng step.
export enum SAGA_STATUS {
  PENDING = 'pending',
  RUNNING = 'running',
  COMPLETED = 'completed',
  FAILED = 'failed',
  COMPENSATING = 'compensating',
  COMPENSATED = 'compensated',
}
