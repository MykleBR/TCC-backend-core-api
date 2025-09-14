import { Router } from 'express'
import { isAuthenticated } from '@middlewares/is-authenticated'
import personController from '@controllers/person'

const router = Router()

router.post('/', personController.create)
router.use(isAuthenticated)
router.get('/', personController.list)
router.route('/:id').get(personController.get).put(personController.update).delete(personController.destroy)

export { router as personRouter }
