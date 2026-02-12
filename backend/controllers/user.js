const User = require('../model/schema')

exports.Createpost= async(req,res)=>{
try {
    const {title,content,isActive}=req.body
    const user = await User({title,content,isActive})
    if(!user){
        res.status(400).json({message:"error on creat"})
    }
    await user.save()
    res.status(201).json({data:user})
} catch (error) {
     res.status(500).json({message:error.message})
}
}


exports.getAllpost= async(req,res)=>{
try {
    const user = await User.find({})
    if(!user){
        res.status(400).json({message:"post is not found"}) 
    }
      res.status(200).json(user)

} catch (error) {
     res.status(500).json({message:error.message})
}
}


exports.getSinglepost= async(req,res)=>{
try {
    const {id} = req.params
    const user = await User.findById(id)
    if(!user){
        res.status(404).json({message:"post is single id is not found "}) 
    }
      res.status(200).json(user)

} catch (error) {
     res.status(500).json({message:error.message})
}
}

exports.updatePost = async(req,res)=>{
try {
    const {title,content,isActive}=req.body
    const {id} = req.params
    const Updateduser = await User.findByIdAndUpdate(
      id,
      {title,content,isActive},
      {new:true})
    if(!Updateduser){
        res.status(400).json({message:"Updated post id is not found "}) 
    }
      res.status(201).json(Updateduser)

} catch (error) {
     res.status(500).json({message:error.message})
}
}


exports.deletePost = async (req, res) => {
  try {
    const { id } = req.params;

    const deletedPost = await User.findByIdAndDelete(id);

    if (!deletedPost) {
      return res.status(404).json({
        message: "Post not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Deleted successfully"
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};
