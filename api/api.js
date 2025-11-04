const {Router} = require("express")
const usersRouter = require("./users/user.router")

const apiRouter = Router()

apiRouter.use("/users",usersRouter)

apiRouter.get("/",(req,res) => {
    res.send("this is / Router()")
})

module.exports = apiRouter