import { services } from '@config'
import authRequest from '@lib/auth-request'

async function send(data) {
  return authRequest.post(`${services.messages}/email/`, data).then(({ data }) => data)
}

const svcEmail = {
  send,
}

export default svcEmail
