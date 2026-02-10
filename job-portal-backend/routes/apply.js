import express from "express";
import multer from "multer";
import { auth } from "../middleware/authMiddleware.js";
import { authorizeRoles } from "../middleware/roleMiddleware.js";
import { applyToJob, getMyApplications, getApplicantsByJob } from "../controllers/applicationController.js";

const router = express.Router();
const upload = multer({ dest: "uploads/" });

router.post("/:jobId", auth, authorizeRoles("candidate"), upload.single("resume"), applyToJob);
router.get("/my-applications", auth, authorizeRoles("candidate"), getMyApplications);
router.get("/job/:jobId", auth, authorizeRoles("employer"), getApplicantsByJob);

export default router;
