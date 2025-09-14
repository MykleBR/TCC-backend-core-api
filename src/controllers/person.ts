import { startTransaction } from "@models"
import personService from "@services/person"
import { Request, Response, NextFunction } from "express"


const get = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const result = await personService.get(req.user!, req.params.id)
        res.status(200).json(result)
    } catch (error) {
        next(error)
    }
}

const list = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const result = await personService.list(req.user!, req.query)
        res.status(200).json(result)
    } catch (error) {
        next(error)
    }
}

const create = async (req: Request, res: Response, next: NextFunction) => {
    startTransaction(req, async (t) => {
        const result = await personService.create(req.user!, req.body)
        t.afterCommit(() => {
            res.status(200).json(result)
        })
    }).catch(next)
}

const update = async (req: Request, res: Response, next: NextFunction) => {
    startTransaction(req, async (t) => {
        const { id } = req.params
        const { body } = req.body
        const result = await personService.update(req.user!, id, body)
        t.afterCommit(() => {
            res.status(200).json(result)
        })
    }).catch(next)
}

const destroy = async (req: Request, res: Response, next: NextFunction) => {
    startTransaction(req, async (t) => {
        const result = await personService.destroy(req.user!, req.params.id)
        t.afterCommit(() => {
            res.status(200).json(result)
        })
    }).catch(next)
}

const personController = {
    get,
    list,
    create,
    update,
    destroy
}

export default personController