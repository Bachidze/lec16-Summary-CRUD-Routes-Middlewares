module.exports = (req,res,next) => {
     const secretword = req.headers.secret
    if(!secretword || secretword !== "admin"){
        return res.status(403).json({message:"unauth",data:null})
    }
    next()
}