import { BranchController } from "./branch.controller.js";

import express from "express";

const router = express.Router();

router.get("/", BranchController.getAllBranchs);

export const BranchRoutes = router;
