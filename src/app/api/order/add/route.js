import { connectDB } from "@/lib/db";
import Order from "@/models/orderModel";

export async function POST(req) {
  try {
    await connectDB();

    const body = await req.json();
    console.log("body",body)
    const {
      fullName,
      phone,
      address,
      city,
      state,
      postalCode,
      items
    } = body;

    // Basic validation
    if (!fullName || !phone || !address || !city || !state || !postalCode || !items || items.length === 0) {
      return new Response(
        JSON.stringify({ message: "All fields are required" }),
        { status: 400 }
      );
    }

  for (let item of items) {
  if (!item.productId || !item.name || !item.quantity || !item.price || !item.size) {
    return new Response(
      JSON.stringify({
        message:
          "Each item must have productId, name, quantity, price, and size",
      }),
      { status: 400 }
    );
  }
}

    const order = await Order.create({
      fullName,
      phone,
      address,
      city,
      state,
      postalCode,
      items
    });

    return new Response(
      JSON.stringify({
        message: "Order placed successfully",
        order
      }),
      { status: 201 }
    );

  } catch (error) {
    console.error("Error creating order:", error);
    return new Response(
      JSON.stringify({ message: "Server error" }),
      { status: 500 }
    );
  }
}
