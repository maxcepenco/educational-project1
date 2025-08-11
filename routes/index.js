import {Router} from "express";
import {brandRouter} from "./brandRouter.js";
import {userRouter} from "./userRouter.js";
import {deviceRouter} from "./deviceRouter.js";
import {typeRouter} from "./typeRouter.js";

export const router = Router({});

router.use('/user',userRouter)
router.use('/type',typeRouter)
router.use('/brands',brandRouter)
router.use('/device',deviceRouter)


