const { Router } = require("express");
const secretInfoMiddleware = require("../api/middlewares/secretInfo.middleware");


const secretRouter = Router()



secretRouter.get("/",secretInfoMiddleware,(req,res) => {
    res.json("secretInfo")
})

module.exports = secretRouter
