import { Router } from 'express';
import * as offerController from '../controllers/offerController';

const router = Router();

router.get('/', offerController.getOffers);
router.get('/:id', offerController.getOfferById);

export default router;
