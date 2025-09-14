import { ILoginUser } from "@interfaces/login"
import { AddressModel, CityModel, StateModel } from "@models"
import { Op, where } from "sequelize"

const create = async (user: ILoginUser, data: any) => {
  const {street, number, district, complement, reference, city_id, state_id, country, postal_code} = data
  const result = await AddressModel.create({street, number, district, complement, reference, city_id, state_id, country, postal_code})
  return result
}

const list = async (user: ILoginUser, filters: any = {}) => {
  const value = filters['name.iLike'] ? `${filters['name.iLike']}` : null;

  const whereClause: any = {};
  if (value) {
    whereClause.name = {
      [Op.iLike]: value,
    };
  }

  const result = await CityModel.findAndCountAll({
    where: whereClause,
    include: [
      {
        model: StateModel,
        as: 'state',
        attributes: ['uf'],
      },
    ],
    limit: filters.limit ? parseInt(filters.limit) : 10,
  });

  return result;
};


const get = async (user: ILoginUser, id: string) => {
}

const update = async (user: ILoginUser, id: string, data: any) => {
}

const destroy = async (user: ILoginUser, id: string) => {
}

const cityService = {
    get,
    list,
    create,
    update,
    destroy,
  };
  
  export default cityService;