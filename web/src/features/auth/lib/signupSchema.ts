import { noUrlCheck, StringNoHTMLNonEmpty } from "@langfuse/shared";
import * as z from "zod";

export const defaultAuthSchemaMessages = {
  nameMax: "Name must be at most 100 characters",
  inputNoUrl: "Input should not contain a URL",
  nameFormat:
    "Name must start with a letter and can only contain letters, numbers, spaces, hyphens, apostrophes, and periods",
  verifiedSignupNameFormat:
    "Name can only contain letters, numbers, and spaces",
  passwordMin: "Password must be at least 8 characters long.",
  passwordSecure:
    "Please choose a secure password by combining letters, numbers, and special characters.",
  passwordMismatch: "Passwords do not match",
};

type AuthSchemaMessages = typeof defaultAuthSchemaMessages;

export type PasswordSchemaMessages = Pick<
  AuthSchemaMessages,
  "passwordMin" | "passwordSecure"
>;

export type NameSchemaMessages = Pick<
  AuthSchemaMessages,
  "nameMax" | "inputNoUrl" | "nameFormat"
>;

export type VerifiedSignupSchemaMessages = Pick<
  AuthSchemaMessages,
  "inputNoUrl" | "verifiedSignupNameFormat"
>;

export type SignupSchemaMessages = NameSchemaMessages & PasswordSchemaMessages;

export type ResetPasswordSchemaMessages = PasswordSchemaMessages &
  Pick<AuthSchemaMessages, "passwordMismatch">;

export const createPasswordSchema = (messages: PasswordSchemaMessages) =>
  z
    .string()
    .min(8, { message: messages.passwordMin })
    .regex(/[A-Za-z]/, { message: messages.passwordSecure })
    .regex(/[0-9]/, { message: messages.passwordSecure })
    .regex(/[^A-Za-z0-9]/, { message: messages.passwordSecure });

export const createNameSchema = (messages: NameSchemaMessages) =>
  StringNoHTMLNonEmpty.max(100, messages.nameMax)
    .transform((value) =>
      value.normalize("NFC").replace(/[\u2018\u2019]/g, "'"),
    )
    .refine((value) => noUrlCheck(value), {
      message: messages.inputNoUrl,
    })
    .refine((value) => /^\p{L}[\p{L}\p{M}\p{N}\s.'\-]*$/u.test(value), {
      message: messages.nameFormat,
    });

export const createVerifiedSignupSchema = (
  messages: VerifiedSignupSchemaMessages,
) =>
  z.object({
    email: z.email(),
    name: StringNoHTMLNonEmpty.refine((value) => noUrlCheck(value), {
      message: messages.inputNoUrl,
    }).refine((value) => /^[a-zA-Z0-9\s]+$/.test(value), {
      message: messages.verifiedSignupNameFormat,
    }),
  });

export const createSignupSchema = (messages: SignupSchemaMessages) =>
  z.object({
    name: createNameSchema(messages),
    email: z.email(),
    password: createPasswordSchema(messages),
    referralSource: z.string().optional(),
  });

export const createResetPasswordSchema = (
  messages: ResetPasswordSchemaMessages,
) => {
  const resetPasswordSchema = createPasswordSchema(messages);

  return z
    .object({
      email: z.email(),
      password: resetPasswordSchema,
      confirmPassword: resetPasswordSchema,
    })
    .refine((data) => data.password === data.confirmPassword, {
      message: messages.passwordMismatch,
      path: ["confirmPassword"],
    });
};

export const passwordSchema = createPasswordSchema(defaultAuthSchemaMessages);

export const nameSchema = createNameSchema(defaultAuthSchemaMessages);

export const signupSchema = createSignupSchema(defaultAuthSchemaMessages);

export const verifiedSignupSchema = createVerifiedSignupSchema(
  defaultAuthSchemaMessages,
);
