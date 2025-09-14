// src/models/employee-profile.ts
export interface IEmployeeProfile {
    id?: string
    person_id: string
    role: EmployeeProfileRole
    sector?: EmployeeProfileSector
  }

  export enum EmployeeProfileRole {
    Teacher = 'teacher',
  }

  export enum EmployeeProfileSector {
    administrative = 'administrative',
    humanResources = 'humanResources',
    pedagogical = 'pedagogical',
    financial = 'financial',
    marketing = 'marketing',
    it = 'informationTechnology',
  }