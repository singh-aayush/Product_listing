const product = require('../models/productlist');
// const user = require('../models/user')

exports.createProduct = async (req, res) => {
    try {
        const {title, price, location} = req.body;
        if(!title || !price || !location) return res.status(400).json({message: 'product lists are missing'})
        
            // console.log('ji', req.user?._id)

        const newProduct = await product.create({
            title, price, location, author : req.user?._id
        })
        if(!newProduct){
            return res.status(400).json({message: 'Some problem in creating product'})
        }
        res.status(200).json({newProduct})
    } catch (error) {   
        console.log("There is some error in fetching the product", error)
        
    }
}

exports.getProduct = async (req, res) => {
    try {
        const allproducts = await product.find();
        if(!allproducts){
            console.log("The product is not present in the DB.")
        }
        res.json({allproducts})
    } catch (error) {   
        console.log("There is some error in fetching the product", error)
        
    }
}

exports.getProductById = async(req, res)=>{
    try {
        const {id} = req.params;
        if(!id){
            return res.status(400).json({message: "Id must be needed"})
        }

        const existingProduct = await product.findById({_id: id})
        if(!existingProduct){
            return res.status(400).json({message:'no product found'})
        }

        res.status(200).json({existingProduct})
    } catch (error) {
        console.error("Error in finding specific prodcut", error)
    }
}