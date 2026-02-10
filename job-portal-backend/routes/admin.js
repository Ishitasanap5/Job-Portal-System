import express from "express";
import { auth } from "../middleware/authMiddleware.js";
import { authorizeRoles } from "../middleware/roleMiddleware.js";
import { approveJob, rejectJob, approveApplication, rejectApplication } from "../controllers/adminController.js";

const router = express.Router();

router.put("/job/approve/:id", auth, authorizeRoles("admin"), approveJob);
router.put("/job/reject/:id", auth, authorizeRoles("admin"), rejectJob);
router.put("/apply/approve/:id", auth, authorizeRoles("admin"), approveApplication);
router.put("/apply/reject/:id", auth, authorizeRoles("admin"), rejectApplication);

export default router;
