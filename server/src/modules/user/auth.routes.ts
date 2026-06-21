import { Router } from "express";
import { authController } from "./auth.controller";
import { loginWithCredentials } from "./auth.pipeline";
import { validateBody } from "../../middlewares/validate.middleware";
import { registerSchema, loginSchema } from "../../types/schemas";

const router = Router();

router.post("/register", validateBody(registerSchema), authController.register);
router.post("/login", validateBody(loginSchema), loginWithCredentials);

export default router;
