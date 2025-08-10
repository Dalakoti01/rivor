import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import Cloth from "@/models/clothModel";
import { parseForm } from "@/lib/parseForm";
import cloudinary from "@/lib/cloudinary";
import { Readable } from "stream";
import sharp from "sharp";

// Disable Next.js default body parser
export const config = {
  api: {
    bodyParser: false,
  },
};

export async function POST(req) {
  try {
    await connectDB();

    // Convert Web ReadableStream to Node ReadableStream
    const readable = Readable.fromWeb(req.body);
    readable.headers = {
      ...Object.fromEntries(req.headers),
    };

    const { fields, files } = await parseForm(readable);

    // Normalize all fields (formidable returns arrays even for single values)
    const normalizedFields = {};
    for (const key in fields) {
      normalizedFields[key] = Array.isArray(fields[key])
        ? fields[key][0]
        : fields[key];
    }

    const {
      name,
      description,
      category,
      originalPrice,
      discountedPrice,
      rating,
      stock,
      sizes,
    } = normalizedFields;

    // Calculate discount percentage
    const discountPercentage =
      ((Number(originalPrice) - Number(discountedPrice)) /
        Number(originalPrice)) *
      100;

    // Parse sizes
    const sizesAvailable =
      typeof sizes === "string" ? sizes.split(",").map((s) => s.trim()) : [];

    // Validate image
    const imageFile = files.image?.[0];
    if (!imageFile) {
      return NextResponse.json({ error: "Image is required" }, { status: 400 });
    }

    // Determine file path for upload
    let filePath = imageFile.filepath;

    // Compress image locally if larger than 10MB
    if (imageFile.size > 10 * 1024 * 1024) {
      const compressedPath = filePath + "-compressed.jpg";
      await sharp(filePath)
        .resize(2000, 2000, { fit: "inside" }) // Optional: limit max dimensions
        .jpeg({ quality: 80 }) // Compress to 80% quality
        .toFile(compressedPath);
      filePath = compressedPath; // Use compressed file for upload
    }

    // Upload image to Cloudinary with server-side compression
    const uploadRes = await cloudinary.uploader.upload(filePath, {
      folder: "clothes",
      quality: "auto:good", // Let Cloudinary choose the best compression
      fetch_format: "auto", // Convert to WebP/AVIF when possible
    });

    console.log({
      name,
      description,
      category,
      originalPrice,
      discountedPrice,
      rating,
      discountPercentage,
      stock,
      sizesAvailable,
    });

    // Create and save product
    const cloth = new Cloth({
      name,
      description,
      category,
      originalPrice: Number(originalPrice),
      discountedPrice: Number(discountedPrice),
      rating: Number(rating),
      discountPercentage: Number(discountPercentage.toFixed(2)),
      stock: Number(stock),
      sizesAvailable,
      coverImage: uploadRes.secure_url,
    });

    await cloth.save();

    return NextResponse.json({ success: true, cloth }, { status: 201 });
  } catch (error) {
    console.error("Error creating product:", error);
    return NextResponse.json({ error: "Server Error" }, { status: 500 });
  }
}
