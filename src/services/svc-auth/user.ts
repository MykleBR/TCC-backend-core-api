import { services } from '@config'
import authRequest from '@lib/auth-request'

const getSchools = (user): Promise<Array<any>> => {
  return authRequest.get<Array<any>>(`${services.auth}/users/${user.id_user}/schools`).then(({ data }) => data)
}

const getSchool = (user, id: string, params = {}): Promise<any> => {
  return authRequest
    .get<any>(`${services.auth}/users/${user.id_user}/schools/${id}`, { params })
    .then(({ data }) => data)
}

const svcUser = {
  getSchools,
  getSchool,
}

export default svcUser
