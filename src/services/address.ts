import { IAddress } from "@interfaces/address"
import { ILoginUser } from "@interfaces/login"
import { AddressModel } from "@models"

const create = async (user: ILoginUser, data: any) => {
  const { street, number, district, complement, reference, postal_code } = data
  
  const city_id = data.city.id
  const state_id = data.city.state_id
  const country = 'Brasil'

  const address: IAddress = {
    street, number, district, complement, reference,
    city_id, state_id, country, postal_code
  }

  const result = await AddressModel.create(address)

  return result
}

const list = async (user: ILoginUser, filter: any = {}) => {
}

const get = async (user: ILoginUser, id: string) => {
  const result = await AddressModel.findByPk(id, { include: ['city', 'state'] })
  return result
}

const update = async (user: ILoginUser, id: string, data: any) => {
  await AddressModel.update(data, { where: { id } })
  return await AddressModel.findByPk(id, { include: ['city', 'state'] })
}

const destroy = async (user: ILoginUser, id: string) => {
}

const addresService = {
    get,
    list,
    create,
    update,
    destroy,
  };
  
  export default addresService;