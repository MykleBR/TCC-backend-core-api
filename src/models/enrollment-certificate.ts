// src/models/enrollment-certificate.ts
import { DataTypes, Model } from 'sequelize'
import { IEnrollmentCertificate } from '@interfaces/enrollment-certificate'

export default class EnrollmentCertificateModel extends Model<IEnrollmentCertificate, Omit<IEnrollmentCertificate, 'id'>> {
  declare id?: string
  declare enrollment_id: string
  declare observation?: string
  declare period?: string
  static toQuery
}

export const init = async (sequelize, toQuery) => {
  EnrollmentCertificateModel.init(
    {
      id: {
        type: DataTypes.UUID,
        primaryKey: true,
        defaultValue: DataTypes.UUIDV4
      },
      enrollment_id: {
        type: DataTypes.UUID,
        allowNull: false
      },
      observation: {
        type: DataTypes.TEXT
      },
      period: {
        type: DataTypes.STRING
      }
    },
    {
      sequelize,
      modelName: 'enrollment_certificate',
      timestamps: false
    }
  )
  EnrollmentCertificateModel.toQuery = toQuery.bind(EnrollmentCertificateModel, 'enrollment_certificate')
}

export const associate = () => {
  // relacionamento com Enrollment será feito pela academic-api
}
