export class DomainError extends Error {
  constructor(readonly code: "notFound" | "forbidden" | "alreadyDelivered") {
    super(code)
  }
}
