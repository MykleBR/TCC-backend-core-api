// src/models/parent-profile.ts
import { DataTypes, Model } from 'sequelize'
import { IParentProfile } from '@interfaces/parent-profile'
import PersonModel from './person'

export default class ParentProfileModel extends Model<IParentProfile, Omit<IParentProfile, 'id'>> {
  declare id?: string
  declare person_id: string
  declare notes?: string
  static toQuery
}

export const init = async (sequelize, toQuery) => {
  ParentProfileModel.init(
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
      notes: {
        type: DataTypes.TEXT,
      },
    },
    {
      sequelize,
      modelName: 'parent_profile',
      timestamps: false,
    }
  )
  ParentProfileModel.toQuery = toQuery.bind(ParentProfileModel, 'parent_profile')
}

export const associate = () => {
  ParentProfileModel.belongsTo(PersonModel, {
    foreignKey: 'person_id',
    as: 'person',
  })
}
