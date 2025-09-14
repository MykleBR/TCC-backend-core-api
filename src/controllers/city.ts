import { startTransaction } from "@models"
import cityService from "@services/city"
import { Request, Response, NextFunction } from "express"


const get = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { id } = req.params
        const result = await cityService.get(req.user!, id )
        res.status(200).json(result)
    } catch (error) {
        next(error)
    }
}

const list = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const result = await cityService.list(req.user!, req.query)
        res.status(200).json(result)
    } catch (error) {
        next(error)
    }
}

const create = async (req: Request, res: Response, next: NextFunction) => {
    startTransaction(req, async (t) => {
        const { body } = req.body
        const result = await cityService.create(req.user!, body)
        t.afterCommit(() => {
            res.status(200).json(result)
        })
    }).catch(next)
}

const update = async (req: Request, res: Response, next: NextFunction) => {
    startTransaction(req, async (t) => {
        const { id } = req.params
        const { body } = req.body
        const result = await cityService.update(req.user!, id, body)
        t.afterCommit(() => {
            res.status(200).json(result)
        })
    }).catch(next)
}

const destroy = async (req: Request, res: Response, next: NextFunction) => {
    startTransaction(req, async (t) => {
        const { id } = req.params
        const result = await cityService.destroy(req.user!, id)
        t.afterCommit(() => {
            res.status(200).json(result)
        })
    }).catch(next)
}

const cityController = {
    get,
    list,
    create,
    update,
    destroy
}

export default cityController