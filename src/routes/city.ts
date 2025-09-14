import { Router } from 'express'
import { isAuthenticated } from '@middlewares/is-authenticated'
import cityController from '@controllers/city'

const router = Router()

router.post('/', cityController.create)
router.use(isAuthenticated)
router.get('/', cityController.list)
router.route('/:id').get(cityController.get).put(cityController.update).delete(cityController.destroy)

export { router as cityRouter }
