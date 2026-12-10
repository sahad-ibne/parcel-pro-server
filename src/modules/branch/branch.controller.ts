import { BranchService } from "./branch.service.js";

const getAllBranchs = (req, res) => {
  res.status(200).json({
    success: true,
    data: BranchService.getAllBranches(),
  });
};

export const BranchController = {
  getAllBranchs,
};
