import express, { Router } from "express";

import { isAuthenticated } from "../../middlewares/isAuthenticated";
import { login, logout, register } from "./auth.controller";

const router: Router = express.Router();

router.post("/register", register);
router.post("/login", login);
router.post("/logout", isAuthenticated, logout);

export default router;
