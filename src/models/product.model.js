
import mongoose from 'mongoose';

const productSchema = new mongoose.Schema(
    {
        title: {type: String, require: true, trim: true},
        sku: {type: String, require: true, unique: true, trim: true},
        price:{type: Number, require: true},
        originalPrice: {type: Number,default: 0},
        category:{type: String, require: true},
        subCategory: {
            type: String,
            default:""
        },
        fabric: {type:String},
        description:{type:String},
        disclaimer:{type:String},

        sizes: [{type: String}], // Array of strings (s,m,....)
        colors: [{type:String}], // Array of strings for frontend filtering
        inStock: {type:Boolean, default: true},
        mainImage: {type: String, require: true}, // Main cover Image URL
        galleryImages: [{ type: String}] // Array of 3 sub-gallery image URLs
    }, 
    { timestamps: true }
);

 
export default mongoose.model("Product",productSchema)

 