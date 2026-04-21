// auth_route.js
import { Router } from "express";
import { login } from "../controllers/auth_controller";

const router = Router();

router.post("/login", login);

export default auth_route;