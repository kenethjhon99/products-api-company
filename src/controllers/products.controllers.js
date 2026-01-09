import Products from "../models/Products";
export const getProducts = async(req, res) => {
    const products = await Products.find();
    res.json(products);  
}
export const createProduct = async(req, res) => {
    const {name, category, price, imgUrl} = req.body;
    const newProduct = new Products({name, category, price, imgUrl});

    const productSaved= await newProduct.save();
    
    res.status(201).json(productSaved);
}
export const getProductById = async(req, res) => {
    const product= await Products.findById(req.params.productId)
    res.status(200).json(product);
}
export const updateProductById = async(req, res) => {
    const updatedProduct= await Products.findByIdAndUpdate( req.params.productId, req.body, 
        {new: true} );
    res.status(200).json(updatedProduct);
}
export const deleteProductById = async(req, res) => {
    const deletedProduct= await Products.findByIdAndDelete( req.params.productId );
    res.status(200).json(deletedProduct);
}
