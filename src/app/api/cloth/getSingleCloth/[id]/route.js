import { connectDB } from "@/lib/db";
import Cloth from "@/models/clothModel";
import { NextResponse } from "next/server";
import mongoose from "mongoose";

export async function GET(request, context) {
  try {
    await connectDB();
    
    // Await params before using
    const { id } = await context.params;

    // Validate MongoDB ObjectId
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json(
        { success: false, message: "Invalid cloth ID" },
        { status: 400 }
      );
    }

    const singleCloth = await Cloth.findById(id);

    if (!singleCloth) {
      return NextResponse.json(
        { success: false, message: "No Such Item Found" },
        { status: 404 }
      );
    }

    return NextResponse.json(
      { success: true, message: "Item Found", singleCloth },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error fetching cloth:", error);
    return NextResponse.json(
      { success: false, message: "Server error" },
      { status: 500 }
    );
  }
}
