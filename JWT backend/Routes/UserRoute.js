import express from 'express';
import { SignUp } from '../Contollers/SignUpController.js';
import { Login } from '../Contollers/LoginController.js';
// import { Verify } from '../Contollers/VerifyContoller.js';
const router=express.Router();
router.post("/SignUp",SignUp);
router.post("/Login",Login)
// router.get("Verify",Verify)
export default router;