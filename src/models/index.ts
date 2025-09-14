// backend/src/models/index.ts
import { Sequelize, Transaction } from 'sequelize'
import { api, database } from '../config'
import { initToQuery } from '@services/query'
import clsService from '@services/cls'
import logger from '@lib/logger'
import { Request } from 'express'
import { randomUUID } from 'crypto'
import AddressModel, * as address from './address'
import PersonModel, * as person from './person'
import CityModel, * as city from './city'
import StateModel, * as state from './state'
import StudentProfileModel, * as studentProfile from './student-profile'
import EmployeeProfileModel, * as employeeProfile from './employee-profile'
import DocumentTemplateModel, * as documentTemplate from './document-template'
import GeneratedDocumentModel, * as generatedDocument from './generated-document'
import EnrollmentCertificateModel, * as enrollmentCertificate from './enrollment-certificate'
import AcademicHistoryModel, * as academicHistory from './academic-history'
import ParentProfileModel, * as parentProfile from './parent-profile'

const namespace = clsService.getNamespace()

Sequelize.useCLS(namespace)

const sequelize = new Sequelize({
  dialect: 'postgres',

  database: database.database,
  host: database.host,
  port: database.port,
  username: database.username,
  password: database.password,
  logging: api.env == 'development' ? logger.log : false,
  schema: database.schema,

  define: {
    freezeTableName: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at',
    deletedAt: 'deleted_at',
    schema: database.schema,
  },

  dialectOptions: database.ssl
    ? {
        ssl: {
          require: true,
          rejectUnauthorized: false,
        },
      }
    : { ssl: false },
})

export const startTransaction = (req: Request, callback: (t: Transaction) => Promise<void>) => {
  const transaction_id = req.get('__transaction') ?? randomUUID()

  return sequelize.transaction(async (t) => {
    clsService.setValue('user', req.user)
    clsService.setValue('__transaction', transaction_id)

    await callback(t)
  })
}
export const getTransaction = () => namespace.get(`transaction`)
export const afterCommit = (cb: (t?) => void) => {
  getTransaction().afterCommit(cb)
}

export { sequelize, Sequelize }
;(async () => {
  const models = [
    address,
    person,
    city,
    state,
    studentProfile,
    employeeProfile,
    documentTemplate,
    generatedDocument,
    enrollmentCertificate,
    academicHistory,
    parentProfile
  ]

  const toQuery = initToQuery(sequelize)

  for (const { init } of models) {
    init(sequelize, toQuery)
  }

  for (const { associate } of models) {
    associate()
  }
})()

export {
  AddressModel,
  PersonModel,
  CityModel,
  StateModel,
  StudentProfileModel,
  EmployeeProfileModel,
  DocumentTemplateModel,
  GeneratedDocumentModel,
  EnrollmentCertificateModel,
  AcademicHistoryModel,
  ParentProfileModel
}
