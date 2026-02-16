import { Router } from "express";
import { create, list, findById, remove } from "../controllers/dev.controller";

const router = Router();

router.post("/devs", create);
router.get("/devs", list);
router.get("/devs/:id", findById);

export default router;
router.delete("/devs/:id", remove);
