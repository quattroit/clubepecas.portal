import type { UserRole } from "@/contracts/common/enums";

export type RegisterUserRequest = {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  phoneNumber: string;
  document: string;
};

export type LoginRequest = {
  email: string;
  password: string;
  /** Quando o mesmo e-mail existe em vendedor e comprador, indica o perfil. */
  role?: UserRole;
};

export type ChangePasswordRequest = {
  currentPassword: string;
  newPassword: string;
  confirmPassword: string;
};

/** POST /api/v1/auth/forgot-password */
export type ForgotPasswordRequest = {
  email: string;
};

/** POST /api/v1/auth/reset-password */
export type ResetPasswordRequest = {
  token: string;
  newPassword: string;
  confirmPassword: string;
};

/** POST /api/v1/auth/confirm-email */
export type ConfirmEmailRequest = {
  token: string;
};

/** POST /api/v1/auth/resend-confirmation */
export type ResendConfirmationRequest = {
  email: string;
};
