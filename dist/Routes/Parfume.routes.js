"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const Parfume_controller_1 = require("../controllers/Parfume.controller");
const multer_1 = __importDefault(require("multer"));
const IsValidToken_1 = __importDefault(require("../Middleware/IsValidToken"));
const multer_storage_cloudinary_1 = require("multer-storage-cloudinary");
const cloudinary_config_1 = __importDefault(require("../cloudinary.config"));
const router = express_1.default.Router();
const storage = new multer_storage_cloudinary_1.CloudinaryStorage({
    cloudinary: cloudinary_config_1.default,
    params: (req, file) => __awaiter(void 0, void 0, void 0, function* () {
        return ({
            folder: "lanivora/parfumes",
            format: file.mimetype.split("/")[1], // jpg, png, webp
            public_id: `${Date.now()}-${file.originalname.split(".")[0]}`,
            transformation: [{ width: 800, height: 800, crop: "limit" }],
        });
    }),
});
const upload = (0, multer_1.default)({ storage });
router.get("/", Parfume_controller_1.getAllParfume);
router.get("/:slug", Parfume_controller_1.getBySlugParfume);
router.post("/edit/:slug", IsValidToken_1.default, upload.array("images", 10), Parfume_controller_1.editParfume);
router.post("/add", IsValidToken_1.default, upload.array("images", 10), Parfume_controller_1.addParfume);
router.delete("/delete/:slug", IsValidToken_1.default, Parfume_controller_1.deleteParfume);
exports.default = router;
