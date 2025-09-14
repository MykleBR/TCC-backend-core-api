// src/models/academic-history.ts
import { DataTypes, Model } from 'sequelize'
import { IAcademicHistory } from '@interfaces/academic-history'

export default class AcademicHistoryModel extends Model<IAcademicHistory, Omit<IAcademicHistory, 'id'>> {
  declare id?: string
  declare student_id: string
  declare grades: any
  declare school_class_ids?: string[]
  declare observations?: string
  static toQuery
}

export const init = async (sequelize, toQuery) => {
  AcademicHistoryModel.init(
    {
      id: {
        type: DataTypes.UUID,
        primaryKey: true,
        defaultValue: DataTypes.UUIDV4
      },
      student_id: {
        type: DataTypes.UUID,
        allowNull: false
      },
      grades: {
        type: DataTypes.JSONB,
        allowNull: false
      },
      school_class_ids: {
        type: DataTypes.ARRAY(DataTypes.UUID)
      },
      observations: {
        type: DataTypes.TEXT
      }
    },
    {
      sequelize,
      modelName: 'academic_history',
      timestamps: false
    }
  )
  AcademicHistoryModel.toQuery = toQuery.bind(AcademicHistoryModel, 'academic_history')
}

export const associate = () => {
  // relacionamento com Student será feito via academic-api se necessário
}
