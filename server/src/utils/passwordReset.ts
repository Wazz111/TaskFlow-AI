
import {
    randomBytes,
    createHash,
  } from "node:crypto";

  // Generate a secure, random password-reset token.
  export const generatePasswordResetToken = (): string => {
    return randomBytes(32).toString("hex");
  };

  // Hash the token before storing it in PostgreSQL.
  export const hashPasswordResetToken = (
    token: string
  ): string => {
    return createHash("sha256")
      .update(token)
      .digest("hex");
  };

  // Password-reset links expire after 30 minutes.
  export const createPasswordResetExpiry = (): Date => {
    const EXPIRY_MINUTES = 30;

    return new Date(
      Date.now() + EXPIRY_MINUTES * 60 * 1000
    );
  };
