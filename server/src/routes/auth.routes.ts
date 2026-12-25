import { Router } from 'express';
import { register, login, verifyEmail, resendVerificationEmail, forgotPassword, resetPassword } from '../controllers/auth.controller';
import { resendUserVerificationEmail } from '../services/auth.service';
import { rateLimit } from 'express-rate-limit';

const router = Router();

router.post('/register', register);
router.post('/login', login);
router.post('/verify-email', verifyEmail);
router.post(
    '/resend-verification',
    resendVerificationEmail
)

const forgotPasswordLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 5,
    standardHeaders: "draft-8",
    legacyHeaders: false,
    message: {
      success: false,
      message: "Too many requests. Please try again later.",
    },
  });

  const resetPasswordLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 10,
    standardHeaders: "draft-8",
    legacyHeaders: false,
    message: {
      success: false,
      message: "Too many attempts. Please try again later.",
    },
  });

  router.post(
    "/forgot-password",
    forgotPasswordLimiter,
    forgotPassword
  );

  router.post(
    "/reset-password",
    resetPasswordLimiter,
    resetPassword
  );

export default router;
