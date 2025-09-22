import express from "express";
import { addParfume, deleteParfume, editParfume, getAllParfume, getBySlugParfume } from "../controllers/Parfume.controller";
import multer from "multer";
import path from "path";
import IsValidToken from "../Middleware/IsValidToken";
import { CloudinaryStorage } from "multer-storage-cloudinary";
import cloudinary from "../cloudinary.config";

const router = express.Router();

const storage = new CloudinaryStorage({
  cloudinary: cloudinary,
  params: async (req, file) => ({
    folder: "lanivora/parfumes",
    format: file.mimetype.split("/")[1], // jpg, png, webp
    public_id: `${Date.now()}-${file.originalname.split(".")[0]}`,
    transformation: [{ width: 800, height: 800, crop: "limit" }],
  }),
});

const upload = multer({ storage });

router.get("/", getAllParfume);
router.get("/:slug", getBySlugParfume);
router.post("/edit/:slug", IsValidToken, upload.array("images", 10), editParfume);
router.post("/add",  IsValidToken, upload.array("images", 10), addParfume);
router.delete("/delete/:slug", IsValidToken, deleteParfume);

export default router;