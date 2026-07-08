import { Router } from 'express';
import usersRouter from "./usersRouter.js";
import phonesRouter from "./phonesRouter.js";

const router = Router();
router.use('/users', usersRouter);
router.use('/phones', phonesRouter);

export default router;