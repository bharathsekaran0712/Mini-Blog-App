// const User = require("../model/schema")

// exports.Createpost = async(req,res)=>{
//     try {
//         const {title,content,isActive} = req.body
//         const user = await User({title,content,isActive})
//         if(!user){
//           return res.status(400).json({message:"error in create post"})
//         }
//         await user.save()
//         res.status(201).json({data:user})
//     } catch (error) {
//         res.status(500).json({message:error.message})
//     }
// }

// exports.getAllpost = async(req,res)=>{
//     try {
//         const user = await find()
//         if(!user){
//            return res.status(400).json({message:"error found in the post"})
//         }
//         res.status(201).json(user)
//     } catch (error) {
//         res.status(500).json({message:error.message})
//     }
// }

// exports.getSinglepost = async(req,res)=>{
//     try {
//         const {id} = req.params
//         const user = await User.findById(id)
//         if(!user){
//           return res.status(400).json({message:"error found in the single id"})
//         }
//         res.status(201).json(user)
//     } catch (error) {
//         res.status(500).json({message:error.message})
//     }
// }

// exports.updatePost = async(req,res)=>{
//     try {
//         const {title,content,isActive} = req.body
//         const {id} = req.params
//         const Updateduser = await User.findByIdAndUpdate(id)
//         if(!Updateduser){
//            return res.status(400).json({message:"error found in the update"})
//         }
//         res.status(201).json(Updateduser)
//     } catch (error) {
//         res.status(500).json({message:error.message})
//     }
// }

// exports.Deletepost = async(res,req)=>{
//     try {
//         const {id} = req.params
//         const Deletedpost = await User.findByIdAndDelete(id)
//         if(!Deletedpost){
//             res.status(404).json({message:"Post not found"})
//         } 
//         res.status(200).json({
//             success:true,
//             message:"Deleted Successfully"
//         })
//     } catch (error) {
//         res.status(500).json({message:error.message})
//     }
// }