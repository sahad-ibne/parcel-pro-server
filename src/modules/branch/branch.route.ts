import { BranchController } from "./branch.controller.js";

import express from "express";

const router = express.Router();

router.get("/branches", BranchController.getAllBranchs);

export const BranchRoute = router;
