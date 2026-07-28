// const Post = require('../models/Post')

// const createpost = async (req, res)=>{
//     try {
//         const {title, content, Image} = req.body
//         const author = req.user.id
//         if(!title || !content || !Image) {
//             return res.status(400).json('title, content, and Image are required')
//         }
//         const newpost = new Post({
//             title,
//             content,
//             Image,
//             author
//         })
//         await newpost.save()
//         res.status(201).json({ message: 'Post created successfully', post: newpost })
//     } catch (error) {
//         console.error(error)
//         res.status(500).json('internal server error')
//     }
// }


// const getallposts = async (req, res)=>{
//     try {
//         const posts = await Post.find().populate('author', 'username email').sort({ createdAt: -1 })
//         res.status(200).json(posts)
//     } catch (error) {
//         console.error(error)
//         res.status(500).json('internal server error')
//     }
// }

// const getsinglepost = async (req, res)=>{
//     try {
//         const post = await Post.findById(req.params.id).populate('author', 'username email')
//         if(!post) {
//             return res.status(404).json('post not found')
//         }
//         res.status(200).json(post)
//     } catch (error) {
//         console.error(error)
//         res.status(500).json('internal server error')
//     }
// }
// const updatepost = async(req,res)=>{
//     try {
//         const {title, content, Image} = req.body
//         const post = await Post.findById(req.params.id)
//         if(!post) {
//             return res.status(404).json('post not found')
//         }
//         if (post.author.toString() !== req.user.id) {
//             return res.status(403).json('not authorized to update this post')
//         }
//         post.title = title || post.title
//         post.content = content || post.content
//         post.Image = Image || post.Image
        
//         const updatedPost = await post.save()
//         res.status(200).json({ message: 'Post updated successfully', post: updatedPost })
//     } catch (error) {
//         console.error(error)
//         res.status(500).json('internal server error')
//     }
// }
// const deletepost = async(req,res)=>{
//     try {
//         const post = await Post.findById(req.params.id)
//         if(!post) {
//             return res.status(404).json('post not found')
//         }
//         if (post.author.toString() !== req.user.id) {
//             return res.status(403).json('not authorized to delete this post')
//         }
//         await Post.findByIdAndDelete(req.params.id)
//         res.status(200).json({ message: 'Post deleted successfully' })
//     } catch (error) {
//         console.error(error)
//         res.status(500).json('internal server error')
//     }
// }

// module.exports = {createpost,getallposts,getsinglepost,updatepost,deletepost}
const Post = require('../models/Post')

const createpost= async(req,res)=>{
    try {
        const {title, content, Image} = req.body
        if(!title || !content || !Image){
            console.log("all fields are required")
          return res.status(400).json('All fields are required')
        }
        const newpost = new Post({
            title,
            content,
            Image,
            author : req.user.id
        })
        await newpost.save()
        res.status(200).json({message: 'post created', newpost})
    } catch (error) {
        console.log(error)
        res.status(500).json('internal server error')
        
    }
}
const getallposts = async(req,res)=>{
    try {
        const post =await Post.find().populate('author', "username  email").sort({ createdAt : -1})
        res.status(200).json(post)
    } catch (error) {
        console.log(error)
        res.status(500).json('internal server error')
    }
}
const getsinglepost =async (req,res)=>{
    try {
        const post =await Post.findById(req.params.id).populate("author", 'username email')
        if(!post){
            return res.status(404).json('post not found')
        }
        res.status(200).json(post)
    }catch (error) {
        console.log(error)
        res.status(500).json('internal server error')   
    }
}
const updatepost = async(req,res)=>{
    try {
        const {title, content, Image} = req.body
        const post = await Post.findById(req.params.id)
        if(!post){
            return res.status(404).json('no post found')
        }
        if(post.author.toString() !== req.user.id){
            return res.status(403).json('Not authorized to update this post')
        }
        post.title = title || post.title
        post.content = content || post.content
        post.Image = Image || post.Image

        const updatedpost = await post.save()
        res.status(200).json({message: 'post updated', updatedpost})
    } catch (error) {
        console.log(error)
        res.status(500).json('internal server error')  
    }
}
const deletepost = async(req,res)=>{
    try {
        const post = await Post.findById(req.params.id)
        if(!post){
            return res.status(404).json('Post not found')
        }
        if(post.author.toString()!== req.user.id){
            return res.status(403).json('not authorized to delete')
        }
        await Post.findByIdAndDelete(req.params.id)
        res.status(200).json({ message: 'Post deleted successfully' })

    } catch (error) {
        console.log(error)
        res.status(500).json('internal server error')   
    }
}
module.exports = {createpost,getallposts,getsinglepost,updatepost,deletepost}