// src/models/student-profile.ts
import { DataTypes, Model } from 'sequelize'
import { IStudentProfile } from '@interfaces/student-profile'
import PersonModel from './person'

export default class StudentProfileModel extends Model<IStudentProfile, Omit<IStudentProfile, 'id'>> {
  declare id?: string
  declare person_id: string
  declare registration_number: string
  declare notes?: string
  declare parent_id: string
  static toQuery
}

export const init = async (sequelize, toQuery) => {
  StudentProfileModel.init(
    {
      id: {
        type: DataTypes.UUID,
        primaryKey: true,
        defaultValue: DataTypes.UUIDV4,
      },
      person_id: {
        type: DataTypes.UUID,
        allowNull: false,
      },
      registration_number: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      notes: {
        type: DataTypes.TEXT,
      },
      parent_id: {
        type: DataTypes.UUID,
        allowNull: false,
      },
    },
    {
      sequelize,
      modelName: 'student_profile',
      timestamps: false,
    }
  )
  StudentProfileModel.toQuery = toQuery.bind(StudentProfileModel, 'student_profile')
}

export const associate = () => {
  StudentProfileModel.belongsTo(PersonModel, {
    foreignKey: 'person_id',
    as: 'person',
  })

  StudentProfileModel.belongsTo(PersonModel, {
    foreignKey: 'parent_id',
    as: 'parent',
  })
}
