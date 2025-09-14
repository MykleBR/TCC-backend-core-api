// src/models/person.ts
import { GenderType, IPerson, PersonType } from '@interfaces/person'
import { DataTypes, Model } from 'sequelize'
import AddressModel from './address'
import { all } from 'axios'

export default class PersonModel extends Model<IPerson, Omit<IPerson, 'id'>> {
  declare id?: string
  declare name: string
  declare cpf: string
  declare phone: string
  declare birthday: Date
  declare gender?: GenderType
  declare nationality?: string
  declare contacts?: { type: 'email' | 'phone' | 'whatsapp', value: string }[]
  declare person_type: PersonType
  declare address_id?: string
  declare created_at?: Date
  declare updated_at?: Date
  declare deleted_at?: Date
  static toQuery
}

export const init = async (sequelize, toQuery) => {
  PersonModel.init(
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
      cpf: {
        type: DataTypes.STRING,
        allowNull: false
      },
      phone: {
        type: DataTypes.STRING
      },
      birthday: {
        type: DataTypes.DATE
      },
      gender: {
        type: DataTypes.ENUM(...Object.keys(GenderType))
      },
      nationality: {
        type: DataTypes.STRING
      },
      contacts: {
        type: DataTypes.JSONB
      },
      person_type: {
        type: DataTypes.ENUM(...Object.keys(PersonType)),
        allowNull: false
      },
      address_id: {
        type: DataTypes.UUID,
        allowNull: true
      },
    },
    {
      sequelize,
      modelName: 'person',
      timestamps: false,
    }
  )
  PersonModel.toQuery = toQuery.bind(PersonModel, 'person')
}

export const associate = () => {
  PersonModel.belongsTo(
    AddressModel, {
      foreignKey: 'address_id', as: 'address'
    })
}
