import {
  CREATE_PHONE_VALIDATION_SCHEMA,
  CREATE_USER_VALIDATION_SCHEMA,
  UPDATE_PHONE_VALIDATION_SCHEMA,
} from "../utils/schemas.js";

export const validateUserOnCreate = async (req, res, next) => {
  try {
    req.body = await CREATE_USER_VALIDATION_SCHEMA.validate(req.body);
    return next();
  } catch (err) {
    return res.status(422).json({
      message: "Validation Error",
      errors: err.errors,
    });
  }
};

export const validatePhoneOnCreate = async (req, res, next) => {
  try {
    req.body = await CREATE_PHONE_VALIDATION_SCHEMA.validate(req.body);
    return next();
  } catch (err) {
    return res.status(422).json({
      message: "Validation Error",
      errors: err.errors,
    });
  }
};
export const validatePhoneOnUpdate = async (req, res, next) => {
  try {
    req.body = await UPDATE_PHONE_VALIDATION_SCHEMA.validate(req.body);
    return next();
  } catch (err) {
    return res.status(422).json({
      message: "Validation Error",
      errors: err.errors,
    });
  }
};
