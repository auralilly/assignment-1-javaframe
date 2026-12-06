import { Router } from "express";
import {
  createCar,
  getCars,
  getCar,
  updateCar,
  deleteCar,
  addReview,
} from "../controller/cars.controller";

const router = Router();

router.post("/", createCar);
router.get("/", getCars);
router.get("/:id", getCar);
router.put("/:id", updateCar);
router.delete("/:id", deleteCar);
// child data
router.post("/:id/reviews", addReview);

export default router;
