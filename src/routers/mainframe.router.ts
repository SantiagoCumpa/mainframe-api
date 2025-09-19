import { Router } from 'express'

import { MainframeService } from '@services/mainframe.service';
import { MainframeController } from '@controllers/mainframe.controller';

// Initialize service and controller
const dataService = new MainframeService();
const mainframeController = new MainframeController(dataService);

const router = Router();

router.get('/get-dataset', mainframeController.getDataset);
router.get('/get-member', mainframeController.getMember);

export { router as mainframeRouter };