export class DomainError extends Error {
  constructor(readonly code: "notFound" | "needsInspection") {
    super(code)
  }
}
