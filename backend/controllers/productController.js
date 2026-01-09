import cloudinary from "../config/cloudinary.js";
import productModel from "../models/productModel.js";

/* ================= ADD PRODUCT ================= */
export const addproduct = async (req, res) => {
  try {

    // 🔴 DEBUG LINE (ADD THIS)
    console.log("FILES:", req.files);

    const {
      name,
      description,
      price,
      category,
      subCategory,
      sizes,
      bestseller,
    } = req.body;

    if (!name || !description || !price || !category || !sizes) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }

    if (!req.files) {
      return res.status(400).json({
        success: false,
        message: "No images uploaded",
      });
    }

    const image1 = req.files.image1?.[0];
    const image2 = req.files.image2?.[0];
    const image3 = req.files.image3?.[0];
    const image4 = req.files.image4?.[0];

    const images = [image1, image2, image3, image4].filter(Boolean);

    const imagesUrl = await Promise.all(
      images.map(async (file) => {
        const result = await cloudinary.uploader.upload(file.path);
        return result.secure_url;
      })
    );

    const product = await productModel.create({
      name,
      description,
      price: Number(price),
      category,
      subCategory,
      sizes: JSON.parse(sizes),
      bestseller: bestseller === "true",
      images: imagesUrl,
      date: Date.now(),
    });

    res.status(201).json({
      success: true,
      product,
    });

  } catch (error) {
    console.error("Add product error:", error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

/* ================= LIST PRODUCTS ================= */
export const listProducts = async (req, res) => {
  try {
    const products = await productModel.find({});
    res.json({
      success: true,
      products,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
