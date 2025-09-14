// src/models/employee-profile.ts
import { DataTypes, Model } from 'sequelize'
import { EmployeeProfileRole, EmployeeProfileSector, IEmployeeProfile } from '@interfaces/employee-profile'
import PersonModel from './person'

export default class EmployeeProfileModel extends Model<IEmployeeProfile, Omit<IEmployeeProfile, 'id'>> {
  declare id?: string
  declare person_id: string
  declare role: EmployeeProfileRole
  declare sector?: EmployeeProfileRole
  static toQuery
}

export const init = async (sequelize, toQuery) => {
  EmployeeProfileModel.init(
    {
      id: {
        type: DataTypes.UUID,
        primaryKey: true,
        defaultValue: DataTypes.UUIDV4
      },
      person_id: {
        type: DataTypes.UUID,
        allowNull: false
      },
      role: {
        type: DataTypes.ENUM(...Object.values(EmployeeProfileRole)),
        allowNull: false
      },
      sector: {
        type: DataTypes.ENUM(...Object.values(EmployeeProfileSector))
      }
    },
    {
      sequelize,
      modelName: 'employee_profile',
      timestamps: false
    }
  )
  EmployeeProfileModel.toQuery = toQuery.bind(EmployeeProfileModel, 'employee_profile')
}

export const associate = () => {
  EmployeeProfileModel.belongsTo(PersonModel, {
    foreignKey: 'person_id',
    as: 'person'
  })
}
