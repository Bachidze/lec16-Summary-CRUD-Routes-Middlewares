const express = require("express")
const apiRouter = require("./api/api")
const secretRouter = require("./secret/secret.route")
const app = express()
const PORT = 8080
app.use(express.json())
app.use("/api",apiRouter)
app.use("/secret",secretRouter)




app.get("/",(req,res) => {
    res.json("thsi is / route")
})




// app.get("/secret",(req,res) => {
//     const secretword = req.headers.secret
//     if(!secretword || secretword !== "admin"){
//         return res.status(403).json({message:"unauth",data:null})
//     }
//     res.json("test")
// })



app.listen(PORT,() => {
    console.log(`server running on http://localhost:${PORT}`)
})

