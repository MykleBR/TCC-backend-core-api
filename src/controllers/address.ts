import { startTransaction } from "@models"
import addresService from "@services/address"
import { Request, Response, NextFunction } from "express"


const get = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const result = await addresService.get(req.user!, req.params.id )
        res.status(200).json(result)
    } catch (error) {
        next(error)
    }
}

const list = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const result = await addresService.list(req.user!, req.query)
        res.status(200).json(result)
    } catch (error) {
        next(error)
    }
}

const create = async (req: Request, res: Response, next: NextFunction) => {
    startTransaction(req, async (t) => {
        const result = await addresService.create(req.user!, req.body)
        t.afterCommit(() => {
            res.status(200).json(result)
        })
    }).catch(next)
}

const update = async (req: Request, res: Response, next: NextFunction) => {
    startTransaction(req, async (t) => {
        const result = await addresService.update(req.user!, req.params.id, req.body)
        t.afterCommit(() => {
            res.status(200).json(result)
        })
    }).catch(next)
}

const destroy = async (req: Request, res: Response, next: NextFunction) => {
    startTransaction(req, async (t) => {
        const { id } = req.params
        const result = await addresService.destroy(req.user!, id)
        t.afterCommit(() => {
            res.status(200).json(result)
        })
    }).catch(next)
}

const addressController = {
    get,
    list,
    create,
    update,
    destroy
}

export default addressController