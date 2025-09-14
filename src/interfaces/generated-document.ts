// src/interfaces/generated-document.ts
export interface IGeneratedDocument {
    id?: string
    template_id: string
    person_id: string
    data: any
    file_url: string
    status: GeneratedDocumentStatus
    created_by_user_id: string
  }

export enum GeneratedDocumentStatus {
  GENERATED = 'generated',
  SIGNED = 'signed',
  CANCELLED = 'cancelled',
}