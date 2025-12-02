import {Router} from "express";
import userAccountController from '../controllers/userAccount.controller.js'
import validate from "../middlewares/userAccount.middleware.js";

const router = new Router();

router.post("/account/register",validate('register'), userAccountController.register)
// router.post("/account/user/:login",)
router.delete("/account/user/:user", userAccountController.removeUser)
router.patch("/account/user/:user",validate('updateUser'), userAccountController.updateUser)
router.patch("/account/user/:user/role/:role",validate('changeRole'), userAccountController.changeRole)
router.delete("/account/user/:user/role/:role", userAccountController.changeRole)
router.patch("/account/password", userAccountController.changePassword)
router.get("/account/user/:user", userAccountController.getUser)


export default router;