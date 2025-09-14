import { ILoginUser } from "@interfaces/login"
import { AddressModel, StateModel } from "@models"

const create = async (user: ILoginUser, data: any) => {
  const {street, number, district, complement, reference, city_id, state_id, country, postal_code} = data
  const result = await AddressModel.create({street, number, district, complement, reference, city_id, state_id, country, postal_code})
  return result
}

const list = async (user: ILoginUser, filter: any = {}) => {
}

const get = async (user: ILoginUser, id: string) => {
  return await StateModel.findByPk(id)
}

const update = async (user: ILoginUser, id: string, data: any) => {
}

const destroy = async (user: ILoginUser, id: string) => {
}

const stateService = {
    get,
    list,
    create,
    update,
    destroy,
  };
  
  export default stateService;