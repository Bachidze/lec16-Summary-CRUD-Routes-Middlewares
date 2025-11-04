const useres = [
    {
        id:1,
        name:"avto",
        age:20
    },
    {
        id:2,
        name:"avto",
        age:20
    },
    {
        id:3,
        name:"avto",
        age:20
    },
    {
        id:4,
        name:"avto",
        age:20
    },
    {
        id:5,
        name:"avto",
        age:20
    },
]



const userInfo = (req,res) => {
    let {page = 1,take = 3} = req.query
    take > 4 ? take = 4 : take
    res.json(useres.slice((page-1) * take,take * page))
}

const userGetByID = (req,res) => {
    const {id} = req.params
    const findUser = useres.find(el => el.id === Number(id))
    if(!findUser){
        return res.status(404).json({message:"user not found",data:null})
    }

    res.json({message:"success",data:findUser})
}


const createUser = (req,res) => {
    const {name,age} = req.body
    if(!name){
        return res.status(400).json({message:"name is required field",data:null})
    }
    const lastID = useres[useres.length - 1]?.id || 0
    const newObj = {
        id:lastID + 1,
        name,
        age
    }
    useres.push(newObj)
    res.json({message:"added successfully",data:useres})
}

const deleteUser = (req,res) => {
    const {id} = req.params
    const index = useres.findIndex(el => el.id === Number(id))
    if(index === -1){
        return res.status(400).json({message:"id is invalid",data:null})
    }
    const deletedUsers = useres.splice(index,1)
    res.json({message:"deleted successfully",data:deletedUsers}) 
}


const updateUser = (req,res) => {
    const {id} = req.params
    const {name,age} = req.body
    const index = useres.findIndex(el => el.id === Number(id))
    if(index === -1){
        return res.status(400).json({message:"id is invalid",data:null})
    }

    useres[index] = {
        ...useres[index],
        name:name || name[index].name,
        age:age || age[index].age
    }
    res.json({message:"updated successfully",data:useres[index]})
}

module.exports = {userInfo,userGetByID,createUser,deleteUser,updateUser}