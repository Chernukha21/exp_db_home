import * as yup from "yup";

const NAME_VALIDATION_SCHEMA = yup.string().min(2).max(32).required();
const PHONE_BRAND_VALIDATION_SCHEMA = yup
  .string()
  .trim()
  .min(2)
  .max(32)
  .required("The brand is required");

const PHONE_MODEL_VALIDATION_SCHEMA = yup
  .string()
  .trim()
  .min(1, "The model is required")
  .max(64, "The model must be at most 64 characters")
  .matches(
    /^[\p{L}\p{N}\s()+\-./]+$/u,
    "The model can contain only letters, numbers, spaces and symbols: ( ) + - . /",
  )
  .required("The model is required");

const PRICE_VALIDATION_SCHEMA = yup
  .number()
  .typeError("The price must be a number")
  .positive("The price must be greater than 0")
  .required("The price is required");

export const CREATE_USER_VALIDATION_SCHEMA = yup.object({
  firstName: NAME_VALIDATION_SCHEMA,
  lastName: NAME_VALIDATION_SCHEMA,
  email: yup.string().email().required(),
  tel: yup
    .string()
    .matches(/^\+\d{12}$/, "Telephone must be a valid phone number."),
});

export const CREATE_PHONE_VALIDATION_SCHEMA = yup.object({
  brand: PHONE_BRAND_VALIDATION_SCHEMA,
  model: PHONE_MODEL_VALIDATION_SCHEMA,
  price: PRICE_VALIDATION_SCHEMA,
  color: yup.string().trim().min(2).max(32).required("The color is required"),
  date_of_production: yup
    .string()
    .matches(/^\d{4}-\d{1,2}-\d{1,2}$/, "Date must be in format yyyy-m-d")
    .required("Date of production is required"),
});

export const UPDATE_PHONE_VALIDATION_SCHEMA = yup.object({
  brand: PHONE_BRAND_VALIDATION_SCHEMA,
  model: PHONE_MODEL_VALIDATION_SCHEMA,
  price: PRICE_VALIDATION_SCHEMA,
});
