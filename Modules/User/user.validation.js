import Joi from "joi";

const signupSchema = Joi.object({
  body: Joi.object({
    name: Joi.string().min(3).max(50).required(),
    email: Joi.string().email().required(),
    password: Joi.string().min(6).max(100).required(),
    age: Joi.number().min(18).max(50).required(),
  }).required(),
  params: Joi.object({}),
  query: Joi.object({}),
});

const signinSchema = Joi.object({
  body: Joi.object({
    email: Joi.string().email().required(),
    password: Joi.string().required(),
  }).required(),
  params: Joi.object({}),
  query: Joi.object({}),
});

const verifyEmailSchema = Joi.object({
  body: Joi.object({}),
  params: Joi.object({
    token: Joi.string().required(),
  }).required(),
  query: Joi.object({}),
});

export { signupSchema, signinSchema, verifyEmailSchema };
