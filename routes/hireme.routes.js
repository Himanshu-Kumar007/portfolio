import express from 'express'

const routes = express.Router()

import {hireme} from "../controller/hireme.controller.js"

routes.post("/hireme" , hireme)

export default routes