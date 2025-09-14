// src/models/document-template.ts
import { DataTypes, Model } from 'sequelize'
import { IDocumentTemplate, DocumentTemplateType } from '@interfaces/document-template'

export default class DocumentTemplateModel extends Model<IDocumentTemplate, Omit<IDocumentTemplate, 'id'>> {
  declare id?: string
  declare name: string
  declare type: DocumentTemplateType
  declare content: string
  declare default_watermark?: string
  static toQuery
}

export const init = async (sequelize, toQuery) => {
  DocumentTemplateModel.init(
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
      type: {
        type: DataTypes.ENUM(...Object.values(DocumentTemplateType)),
        allowNull: false
      },
      content: {
        type: DataTypes.TEXT,
        allowNull: false
      },
      default_watermark: {
        type: DataTypes.STRING
      }
    },
    {
      sequelize,
      modelName: 'document_template',
      timestamps: false
    }
  )
  DocumentTemplateModel.toQuery = toQuery.bind(DocumentTemplateModel, 'document_template')
}

export const associate = () => {}
