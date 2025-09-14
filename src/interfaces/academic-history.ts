// src/interfaces/academic-history.ts
export interface IAcademicHistory {
    id?: string
    student_id: string
    grades: any
    school_class_ids?: string[]
    observations?: string
  }