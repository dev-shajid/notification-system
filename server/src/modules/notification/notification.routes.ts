import { Router } from "express";
import { notificationController } from "./notification.controller";
import { requireAuth } from "../../middlewares/auth.middleware";
import { validateBody } from "../../middlewares/validate.middleware";
import { triggerNotificationSchema, updatePreferencesSchema } from "../../types/schemas";

const router = Router();

router.use(requireAuth);

router.get("/", notificationController.list);
router.patch("/:id/read", notificationController.markRead);

router.get("/preferences", notificationController.getPreferences);
router.patch("/preferences", validateBody(updatePreferencesSchema), notificationController.updatePreferences);

router.post("/trigger", validateBody(triggerNotificationSchema), notificationController.trigger);

export default router;
