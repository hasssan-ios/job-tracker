import express from "express";
import {
  createJob,
  deleteJob,
  getJobById,
  getJobs,
  getJobStats,
  getTimeline,
  updateJob
} from "../controllers/jobController.js";
import protect from "../middleware/authMiddleware.js";

const router = express.Router();

router.use(protect);

router.get("/stats/summary", getJobStats);
router.get("/timeline/history", getTimeline);
router.route("/").get(getJobs).post(createJob);
router.route("/:id").get(getJobById).put(updateJob).delete(deleteJob);

export default router;
