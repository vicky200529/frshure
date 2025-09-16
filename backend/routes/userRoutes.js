import express from "express";
import {
  createUserProfile,
  getAllProfiles,
  getProfileById,
  updateProfile,
  deleteProfile,
} from "../controllers/userController.js";

const router = express.Router();

router.post("/", createUserProfile);
router.get("/", getAllProfiles);
router.get("/:id", getProfileById);
router.put("/:id", updateProfile);
router.delete("/:id", deleteProfile);

export default router;
