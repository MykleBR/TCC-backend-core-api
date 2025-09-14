// src/models/generated-document.ts
import { DataTypes, Model } from 'sequelize'
import { IGeneratedDocument, GeneratedDocumentStatus } from '@interfaces/generated-document'
import DocumentTemplateModel from './document-template'
import PersonModel from './person'

export default class GeneratedDocumentModel extends Model<IGeneratedDocument, Omit<IGeneratedDocument, 'id'>> {
  declare id?: string
  declare template_id: string
  declare person_id: string
  declare data: any
  declare file_url: string
  declare status: GeneratedDocumentStatus
  declare created_by_user_id: string
  static toQuery
}

export const init = async (sequelize, toQuery) => {
  GeneratedDocumentModel.init(
    {
      id: {
        type: DataTypes.UUID,
        primaryKey: true,
        defaultValue: DataTypes.UUIDV4
      },
      template_id: {
        type: DataTypes.UUID,
        allowNull: false
      },
      person_id: {
        type: DataTypes.UUID,
        allowNull: false
      },
      data: {
        type: DataTypes.JSONB
      },
      file_url: {
        type: DataTypes.STRING,
        allowNull: false
      },
      status: {
        type: DataTypes.ENUM(...Object.values(GeneratedDocumentStatus)),
        allowNull: false
      },
      created_by_user_id: {
        type: DataTypes.UUID
      }
    },
    {
      sequelize,
      modelName: 'generated_document',
      timestamps: true
    }
  )
  GeneratedDocumentModel.toQuery = toQuery.bind(GeneratedDocumentModel, 'generated_document')
}

export const associate = () => {
  GeneratedDocumentModel.belongsTo(DocumentTemplateModel, {
    foreignKey: 'template_id',
    as: 'template'
  })
  GeneratedDocumentModel.belongsTo(PersonModel, {
    foreignKey: 'person_id',
    as: 'person'
  })
}
