import { connectDB } from "@/lib/db";
import Cloth from "@/models/clothModel";
import { NextResponse } from "next/server";

export async function GET(request) {
  try {
    await connectDB()
    const allCloths = await Cloth.find({category : "female"});
    if (allCloths.length === 0) {
      return NextResponse.json(
        { success: false, message: "No Cloths Found" },
        { status: 404 }
      );
    } else {
      return NextResponse.json(
        { success: true, allCloths, message: "All Cloths fetched" },
        { status: 200 }
      );
    }
  } catch (error) {
    console.log(error);
    return NextResponse.json({ success: false }, { status: 500 });
  }
}
