import express from "express";
import { createJob, updateJob, deleteJob, getAllJobs, getJobById } from "../controllers/jobController.js";
import { auth } from "../middleware/authMiddleware.js";
import { authorizeRoles } from "../middleware/roleMiddleware.js";

const router = express.Router();

router.post("/create", auth, authorizeRoles("employer"), createJob);
router.put("/update/:id", auth, authorizeRoles("employer"), updateJob);
router.delete("/delete/:id", auth, authorizeRoles("employer"), deleteJob);
router.get("/all", auth, getAllJobs);
router.get("/:id", auth, getJobById);

export default router;
