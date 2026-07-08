import { Router } from "express";
import {
  createUser,
  deleteUserById,
  getAllUsers,
  getUserById,
  updateUserById,
} from "../controllers/usersController.js";
import { validateUserOnCreate } from "../middleware/validate.js";
import { paginationUsers } from "../middleware/pagination.js";
import { getPhonesByUserId } from "../controllers/phonesController.js";

const usersRouter = Router();

usersRouter
  .route("/")
  .get(paginationUsers, getAllUsers)
  .post(validateUserOnCreate, createUser);

usersRouter
  .route("/:id")
  .get(getUserById)
  .patch(updateUserById)
  .delete(deleteUserById);

usersRouter.get("/:id/phones", getPhonesByUserId);

export default usersRouter;
