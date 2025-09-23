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
const Parfume_model_1 = __importDefault(require("../Models/Parfume.model"));
const cloudinary_config_1 = __importDefault(require("../cloudinary.config"));
class ParfumeRepository {
    constructor() {
        this.model = Parfume_model_1.default;
    }
    getAllParfume(isAdminPanel) {
        return __awaiter(this, void 0, void 0, function* () {
            let parfumes;
            if (isAdminPanel) {
                parfumes = yield this.model.find().populate("campaignId");
            }
            else {
                parfumes = yield this.model.find({ isActive: true }).populate("campaignId");
            }
            return parfumes;
        });
    }
    getBySlugParfume(slug, isAdminPanel) {
        return __awaiter(this, void 0, void 0, function* () {
            let parfume;
            if (isAdminPanel) {
                parfume = (yield this.model.findOne({ slug: slug }).populate("campaignId"));
            }
            else {
                parfume = (yield this.model.findOne({ slug: slug, isActive: true }).populate("campaignId"));
            }
            return parfume;
        });
    }
    addParfume(data) {
        return __awaiter(this, void 0, void 0, function* () {
            yield this.model.create(data);
        });
    }
    deleteParfume(slug) {
        return __awaiter(this, void 0, void 0, function* () {
            const status = yield this.model.findOneAndDelete({ slug: slug });
            for (const url of status.images) {
                const publicId = extractPublicId(url);
                try {
                    yield cloudinary_config_1.default.uploader.destroy(publicId);
                }
                catch (error) {
                    console.error("Photo Deleting Error(Cloudinary):", publicId, error);
                    return false;
                }
            }
            return status ? true : false;
        });
    }
    editParfume(slug, data) {
        return __awaiter(this, void 0, void 0, function* () {
            const resolvedData = yield data;
            const updatePayload = Object.assign({}, resolvedData);
            if (!resolvedData.images || resolvedData.images.length === 0) {
                delete updatePayload.images;
            }
            const editedParfume = yield this.model.updateOne({ slug: slug }, { $set: updatePayload });
            return editedParfume;
        });
    }
}
exports.default = ParfumeRepository;
const extractPublicId = (url) => {
    var _a;
    const parts = url.split("/");
    const fileName = (_a = parts.pop()) === null || _a === void 0 ? void 0 : _a.split(".")[0];
    const folder = parts.slice(-2).join("/");
    return `${folder}/${fileName}`;
};
