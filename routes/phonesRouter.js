import { Router } from "express";
import {
  createPhone,
  deletePhoneById,
  getPhoneById,
  getPhones,
  updatePhoneById,
} from "../controllers/phonesController.js";
import {
  validatePhoneOnCreate,
  validatePhoneOnUpdate,
} from "../middleware/validate.js";
import { paginationPhones } from "../middleware/pagination.js";
const phonesRouter = Router();

phonesRouter
  .route("/")
  .post(validatePhoneOnCreate, createPhone)
  .get(paginationPhones, getPhones);
phonesRouter
  .route("/:id")
  .get(getPhoneById)
  .patch(validatePhoneOnUpdate, updatePhoneById)
  .delete(deletePhoneById);

export default phonesRouter;
