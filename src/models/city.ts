// src/models/city.ts
import { DataTypes, Model } from 'sequelize'
import { ICity } from '@interfaces/city'
import StateModel from './state'

export default class CityModel extends Model<ICity, Omit<ICity, 'id'>> {
  declare id?: string
  declare name: string
  declare state_id: string
  static toQuery
}

export const init = async (sequelize, toQuery) => {
  CityModel.init(
    {
      id: {
        type: DataTypes.UUID,
        primaryKey: true,
        defaultValue: DataTypes.UUIDV4
      },
      name: {
        type: DataTypes.STRING,
        allowNull: false
      },
      state_id: {
        type: DataTypes.UUID,
        allowNull: false
      },
    },
    {
      sequelize,
      modelName: 'city',
      timestamps: false,
    }
  )
  CityModel.toQuery = toQuery.bind(CityModel, 'city')
}

export const associate = () => {
  CityModel.belongsTo(
    StateModel, {
      foreignKey: 'state_id', as: 'state'
    })
}
