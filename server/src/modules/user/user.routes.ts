import express, { Router } from "express";
import { isAuthenticated } from "../../middlewares/isAuthenticated";
import { } from "../auth/auth.controller";
import { getMe } from "./user.controller";

const router: Router = express.Router();

router.get("/me", isAuthenticated, getMe);

export default router;