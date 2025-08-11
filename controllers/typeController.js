import models from "../models/models.js";
const { Type } = models;
import {ApiError} from "../error/apiError.js";
class TypeController {
    async create(req, res, next) {
        try {
            const { name } = req.body;
            if (!name) {
                return next(ApiError.badRequest('Поле name обязательно'));
            }
            const type = await Type.create({ name });
            return res.json(type);
        } catch (error) {
            console.error(error); // Для отладки
            next(error);
        }
    }

    async getAll(req, res) {
        const types = await Type.findAll()
        return res.json(types)
    }
}


export default new TypeController();