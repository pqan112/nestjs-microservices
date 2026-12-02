export enum QUEUE_GROUPS {
  MAIL = 'mail-group',
}

// Injection token của Kafka client, đặt theo service nhận message.
export enum QUEUE_SERVICES {
  MAIL_SERVICE = 'KAFKA_MAIL_SERVICE',
}

// Kafka clientId, đặt theo service gửi message.
export enum QUEUE_CLIENTS {
  INVOICE = 'invoice',
}

export enum QUEUE_TOPICS {
  INVOICE_SENT = 'invoice-sent',
}
