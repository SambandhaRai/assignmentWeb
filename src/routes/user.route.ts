import { Router } from "express";
import { UserController } from "../controllers/user.controller";

const router: Router = Router();

const userController = new UserController()

router.get('/', userController.getAllUsers)
router.get('/:id', userController.getSingleUser)
router.post('/', userController.createUsers)
router.put('/:id', userController.updateUser)
router.delete('/:id', userController.deleteUser)

export default router;
