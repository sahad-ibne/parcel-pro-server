import type { Request, Response, NextFunction } from "express";
import { BranchService } from "./branch.service.js";

const getAllBranchs = (req: Request, res: Response, next: NextFunction) => {
  try {
    res.status(200).json({
      success: true,
      data: BranchService.getAllBranches(),
    });
  } catch (error) {
    next(error);
  }
};

export const BranchController = {
  getAllBranchs,
};
