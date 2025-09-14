// src/models/state.ts
import { DataTypes, Model } from 'sequelize'
import { IState } from '@interfaces/state'

export default class StateModel extends Model<IState, Omit<IState, 'id'>> {
  declare id?: string
  declare name: string
  declare uf: string
  static toQuery
}

export const init = async (sequelize, toQuery) => {
  StateModel.init(
    {
      id: {
        type: DataTypes.UUID,
        primaryKey: true,
        defaultValue: DataTypes.UUIDV4,
      },
      name: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      uf: {
        type: DataTypes.STRING,
        allowNull: false,
      },
    },
    {
      sequelize,
      modelName: 'state',
      timestamps: false,
    },
  )
  StateModel.toQuery = toQuery.bind(StateModel, 'state')
}

export const associate = () => {}
