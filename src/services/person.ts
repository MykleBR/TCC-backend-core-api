import { ILoginUser } from "@interfaces/login"
import { PersonModel } from "@models"

const create = async (user: ILoginUser, data: any) => {
  const {name, cpf, phone, birthday, person_type, address_id} = data
  const personData = {
    name: name ?? '',
    cpf: cpf ?? '',
    phone: phone ?? '',
    birthday: birthday ?? null,
    person_type: person_type ?? '',
    address_id: address_id ?? null
  }
  const result = await PersonModel.create(personData)
  return result
}

const list = async (user: ILoginUser, filter: any = {}) => {
}

const get = async (user: ILoginUser, id: string) => {
    return await PersonModel.findByPk(id)
}

const update = async (user: ILoginUser, id: string, data: any) => {
}

const destroy = async (user: ILoginUser, id: string) => {
  return await PersonModel.destroy({ where: { id } })
}

const personService = {
    get,
    list,
    create,
    update,
    destroy,
  };
  
  export default personService;