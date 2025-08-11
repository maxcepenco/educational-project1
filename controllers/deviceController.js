import { v4 as uuidv4 } from 'uuid';
import models from "../models/models.js"
import { fileURLToPath } from 'url';
import path from 'path';
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const {Device, DeviceInfo} = models;
import {ApiError} from "../error/apiError.js";

class DeviceController {
    async create(req, res, next) {
    try{
        let {name, price, brandId, typeId, info} = req.body;
        if(!req.files || !req.files.img) {
            return next(ApiError.badRequest('File is not valid'))
        }
        const {img} = req.files
        let fileName = uuidv4() + ".jpg";
         await img.mv(path.resolve(__dirname, '..', 'static', fileName));
        const device = await Device.create({name, price, brandId, typeId, img:fileName})
        if(info) {
           info = JSON.parse(info)
            info.forEach(i => DeviceInfo.create(
                {
                    title: i.title,
                    description: i.description,
                    deviceId: device.id,
                }
            ));
        }
        res.json(device)
}catch(e){
  next(ApiError.badRequest(e.message))
}


    }

    async getAll(req, res) {
        let {brandId, typeId,limit, page} = req.query
        page = Number(page) || 1
        limit = Number(limit) || 9
        let offset = page * limit - limit
        let devices
        if (!brandId && !typeId) {
            devices = await Device.findAndCountAll({limit, offset})
        }
        if (brandId && !typeId) {
            devices = await Device.findAndCountAll({where: {brandId}, limit, offset})
        }
        if (!brandId && typeId) {
            devices = await Device.findAndCountAll({where: {typeId},limit, offset})
        }
        if (brandId && typeId) {
            devices = await Device.findAndCountAll({where: {typeId, brandId}, limit, offset})
        }
        return res.json(devices)
    }
    async getById(req, res) {
        const {id} = req.params
        const device = await Device.findAll({
                where: {id},
                include: [{model: DeviceInfo, as: 'info'}],
        },
        )
        return res.json(device)

    }

}

export default new DeviceController()