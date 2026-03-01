import Joi from "joi";

const mongoId = Joi.string().hex().length(24);

const createPostSchema = Joi.object({
  body: Joi.object({
    title: Joi.string().trim().min(1).required(),
    content: Joi.string().trim().min(1).required(),
  }).required(),
  params: Joi.object({}),
  query: Joi.object({}),
});

const updatePostSchema = Joi.object({
  body: Joi.object({
    title: Joi.string().trim().min(1),
    content: Joi.string().trim().min(1),
  })
    .min(1)
    .required(),
  params: Joi.object({
    id: mongoId.required(),
  }).required(),
  query: Joi.object({}),
});

const postIdSchema = Joi.object({
  body: Joi.object({}),
  params: Joi.object({
    id: mongoId.required(),
  }).required(),
  query: Joi.object({}),
});

export { createPostSchema, updatePostSchema, postIdSchema };
