import models from "../models/models.js"
const {User, Basket} = models
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken';
import {ApiError} from "../error/apiError.js"

const generatedJwt = (id, email, role) => {
    return jwt.sign(
        { id, email, role },
        process.env.SECRET_KEY,
        { expiresIn: '1h' }
    )
}
class userController {
    async registration(req, res, next) {
        const { email, password, role } = req.body;
        if (!email || !password) {
            return next(ApiError.badRequest('No email or password'));
        }
        const candidate = await User.findOne({ where: { email } });
        if (candidate) {
            return next(ApiError.badRequest('Email exists'));
        }
        const hashedPassword = await bcrypt.hash(password, 5);
        const user = await User.create({ email, role, password: hashedPassword });
        await Basket.create({ userId: user.id });
        const token = generatedJwt(user.id, user.email, user.role)
        return res.json({token})
    }

   async login(req, res) {
        const { email, password, next} = req.body
       const user = await User.findOne({where: {email}})
       if (!user) {
           return next(ApiError.internalError('Invalid email or password'));
       }
       let comparePassword = await bcrypt.compare(password, user.password);
       if (!comparePassword) {
           return next(ApiError.internalError('Invalid password'));
       }
       const token = generatedJwt(user.id, user.email, user.role)
       return res.json({token})
   }

  async  check(req, res, next) {
      const token = generatedJwt(user.id, user.email, user.role)
      return res.json({token})

  }
}


export default new userController();