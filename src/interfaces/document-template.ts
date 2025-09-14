// src/interfaces/document-template.ts
export interface IDocumentTemplate {
    id?: string
    name: string
    type: DocumentTemplateType
    content: string
    default_watermark?: string
  }

export enum DocumentTemplateType {
    DECLARATION = 'declaration',
    CERTIFICATE = 'certificate',
    HISTORY = 'history',
    CUSTOM = 'custom',
  }