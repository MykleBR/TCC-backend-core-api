// backend/src/routes/index.ts
import { Router } from 'express'
import { addressRouter } from './address'
import { personRouter } from './person'
import { cityRouter } from './city'
import { stateRouter } from './state'

const router = Router()

router.use('/person', personRouter)
router.use('/address', addressRouter)
router.use('/city', cityRouter)
router.use('/state', stateRouter)


export { router }
