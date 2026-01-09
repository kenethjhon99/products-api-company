import { Schema, model } from "mongoose";

const productSchema= new Schema({
    name: { type: String, required: true },
    category: { type: String, required: true },
    price: { type: Number, required: true },
    imgUrl: { type: String, required: false, default: "" }
}, {
    timestamps: true,
    versionKey: false
});

export default model("Product", productSchema);