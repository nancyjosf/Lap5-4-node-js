import Joi from "joi";

const mongoId = Joi.string().hex().length(24);

const createCommentSchema = Joi.object({
  body: Joi.object({
    content: Joi.string().trim().min(1).required(),
    post: mongoId.required(),
  }).required(),
  params: Joi.object({}),
  query: Joi.object({}),
});

const updateCommentSchema = Joi.object({
  body: Joi.object({
    content: Joi.string().trim().min(1).required(),
  }).required(),
  params: Joi.object({
    id: mongoId.required(),
  }).required(),
  query: Joi.object({}),
});

const commentIdSchema = Joi.object({
  body: Joi.object({}),
  params: Joi.object({
    id: mongoId.required(),
  }).required(),
  query: Joi.object({}),
});

export { createCommentSchema, updateCommentSchema, commentIdSchema };
