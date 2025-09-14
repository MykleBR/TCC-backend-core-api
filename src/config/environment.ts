import { configDotenv } from 'dotenv'

configDotenv({ override: true })

export const api = {
  env: process.env.ENVIRONMENT ?? 'development',
  name: 'core',
  port: process.env.PORT || 8001,
  jwt_secret: process.env.SECRET!,
  username: process.env.SERVICE_USERNAME,
  password: process.env.SERVICE_PASSWORD,
  captcha_key: process.env.CAPTCHA_KEY,
}

export const database = {
  port: parseInt(process.env.DB_PORT || '5432'),
  database: process.env.DB_DATABASE,
  schema: process.env.DB_SCHEMA ?? api.name,
  host: process.env.DB_HOST,
  username: process.env.DB_USERNAME,
  password: process.env.DB_PASSWORD,
  ssl: process.env.DB_SSL == 'true',
}

export const services = {
  auth: process.env.AUTH_URL,
  messages: process.env.MESSAGE_URL,
}

export const googleApi = {
  key: process.env.GOOGLE_API_KEY,
}

export const frontend = {
  url: process.env.FRONT_URL,
}
