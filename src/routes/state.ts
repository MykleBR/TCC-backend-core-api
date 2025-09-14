import { Router } from 'express'
import { isAuthenticated } from '@middlewares/is-authenticated'
import stateController from '@controllers/state'

const router = Router()

router.post('/', stateController.create)
router.use(isAuthenticated)
router.get('/', stateController.list)
router.route('/:id').get(stateController.get).put(stateController.update).delete(stateController.destroy)

export { router as stateRouter }
