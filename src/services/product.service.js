 
// import Product from "../models/product.model.js"; // ✅ নাম মিলিয়ে ইমপোর্ট করো

// const createProduct = async (productData) => {
//     const product = new Product(productData); // ✅ এখন কাজ করবে
//     return await product.save();
// };

// const getAllProducts = async (filter) => {
//     const query = {};

//     // if from frontend come to data filter
//     if (filter.color) {
//         query.colors = filter.color; // ⚠️ নিচে নোট দেখো - schema তে ফিল্ড নাম "colors" (plural)
//     }

//     // category filter
//     if (filter.category) {       // ✅ filters না, filter (প্যারামিটারের নামের সাথে মিল রাখতে হবে)
         

//         query.category = filter.category;
//     }
//     console.log("Mongoose Executing Query", query)

//     const products = await Product.find(query);
//     return await Product.find(query).sort({ createdAt: -1 });
// };

// const getAllCategories = async() => {
//     const categories = await Product.distinct("category");
//     return categories.filter(Boolean);
// }

// const getProductById = async(id) => {
//     return await Product.findById(id);
// }

// export default { createProduct, getAllProducts,getAllCategories,getProductById };
































import Product from "../models/product.model.js";

const createProduct = async (productData) => {
    const product = new Product(productData);
    return await product.save();
};

const getAllProducts = async (filter) => {
    const baseQuery = {};
    const query = {};

    if (filter.category) {
        baseQuery.category = filter.category;
    }

    if (filter.subCategory) {
        baseQuery.subCategory = filter.subCategory;
    }

    Object.assign(query, baseQuery);

    if (filter.colors?.length) {
        query.colors = { $in: filter.colors };
    } else if (filter.color) {
        query.colors = filter.color;
    }

    if (filter.sizes?.length) {
        query.sizes = { $in: filter.sizes };
    }

    if (Number.isFinite(filter.maxPrice)) {
        query.price = { $lte: filter.maxPrice };
    }

    const productsQuery = Product.find(query).sort({ createdAt: -1, _id: -1 });
    if (filter.page && filter.limit) {
        productsQuery.skip((filter.page - 1) * filter.limit).limit(filter.limit);
    }

    const [products, totalCount, highestPricedProduct] = await Promise.all([
        productsQuery,
        Product.countDocuments(query),
        Product.find(baseQuery).sort({ price: -1 }).select("price").limit(1).lean(),
    ]);

    return {
        products,
        totalCount,
        maxPrice: highestPricedProduct?.price || 0,
    };
};

const getAllCategories = async () => {
    const categories = await Product.distinct("category");
    return categories.filter(Boolean);
};

const getProductById = async (id) => {
    return await Product.findById(id);
};

export default { createProduct, getAllProducts, getAllCategories, getProductById };