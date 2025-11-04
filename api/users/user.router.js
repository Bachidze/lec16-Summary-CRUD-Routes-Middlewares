const { Router } = require("express");
const { userInfo, userGetByID, createUser, deleteUser, updateUser } = require("./user.services");
const secretInfoMiddleware = require("../middlewares/secretInfo.middleware");

const usersRouter = Router()





usersRouter.get("/",secretInfoMiddleware,userInfo)

usersRouter.get("/:id",userGetByID)

usersRouter.post("/",createUser)

usersRouter.delete("/:id",deleteUser)

usersRouter.put("/:id",updateUser)



module.exports = usersRouter