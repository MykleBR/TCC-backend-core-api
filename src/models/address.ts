// src/models/address.ts
import { IAddress } from '@interfaces/address'
import { DataTypes, Model } from 'sequelize'
import CityModel from './city'
import StateModel from './state'

export default class AddressModel extends Model<IAddress, Omit<IAddress, 'id'>> {
  declare id?: string
  declare street: string
  declare number: string
  declare district: string
  declare complement?: string
  declare reference?: string
  declare city_id: string
  declare state_id: string
  declare country: string
  declare postal_code: string
  static toQuery
}

export const init = async (sequelize, toQuery) => {
  AddressModel.init(
    {
      id: {
        type: DataTypes.UUID,
        primaryKey: true,
        defaultValue: DataTypes.UUIDV4,
      },
      street: {
        type: DataTypes.STRING,
        allowNull: false
      },

      number: {
        type: DataTypes.STRING,
        allowNull: false
      },

      district: {
        type: DataTypes.STRING,
        allowNull: false
      },

      complement: {
        type: DataTypes.STRING
      },

      reference: {
        type: DataTypes.STRING
      },

      city_id: {
        type: DataTypes.UUID,
        allowNull: false
      },

      state_id: {
        type: DataTypes.UUID,
        allowNull: false
      },

      country: {
        type: DataTypes.STRING,
        allowNull: false
      },

      postal_code: {
        type: DataTypes.STRING,
        allowNull: false
      },
    },
    {
      sequelize,
      modelName: 'address',
      timestamps: false,
    }
  )
  AddressModel.toQuery = toQuery.bind(AddressModel, 'address')
}

export const associate = () => {
  AddressModel.belongsTo(
    CityModel, {
    foreignKey: 'city_id', as: 'city'
  })
  AddressModel.belongsTo(
    StateModel, {
    foreignKey: 'state_id', as: 'state'
  })
}
