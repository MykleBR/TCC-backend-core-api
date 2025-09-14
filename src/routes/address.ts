import { Router } from 'express'
import { isAuthenticated } from '@middlewares/is-authenticated'
import addressController from '@controllers/address'

const router = Router()

router.post('/', addressController.create)
router.use(isAuthenticated)
router.get('/', addressController.list)
router.route('/:id').get(addressController.get).put(addressController.update).delete(addressController.destroy)

export { router as addressRouter }
