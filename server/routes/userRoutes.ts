import express from "express";
import { signup } from "../controllers/user/signUp";
import { login } from "../controllers/user/login";
import { getUsersByRole } from "../controllers/user/getUserByRole";
import { getUserById } from "../controllers/user/getUserById";
import { getAllUsers } from "../controllers/user/getAllUsers";
import { updateUser } from "../controllers/user/editUser";

const router = express.Router();

router.post('/signUp', signup);
router.post('/login', login);
router.get('/getUseryByRole/:role', getUsersByRole);
router.get('/getUserById/:id', getUserById);
router.get('/getAllUsers', getAllUsers);
router.patch('/updateUser/:id', updateUser);

export default router;
