const User =  require("../modules/User");

exports.getUsersProfile= async(req ,res)=>{
    try{
        const user= await User.findById(req.params.id)
        if(!user) 
            return res.status(404).json({message:"User not found"});
        res.status(200).json(user);
    } catch (err){
        res.status(500).json({message:"server error",error:err.message});

    };
    exports.getAllUsers = async (req, res)=>{
        try{
            let page = parseInt(req.querry.page)||1;
            let limit = parseInt(req.querry.limit)||10;
            const skip =(page-1)*limit;
            const totalUsers = await User.find().skip.limit(limit);
            res.status(200).json({
                totalUsers,
                currentPage:page,
                totalPages:Math.ceil(totalUsers/limit),
        
            });

        } catch(err){
            res.status(500.json({message:"server error"}))
        }
    }
}