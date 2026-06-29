import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    
    // Return the processed form data matching the requested response format
    const responseData = {
      name: body.name || "",
      email: body.email || "",
      country: body.country || "",
      number: body.number || "",
      subject: body.subject || "",
      message: body.message || "",
      pagefrom: body.pagefrom || "https://dinoustech.com/contact"
    };

    console.log("Form submission received:", responseData);
    
    return NextResponse.json(responseData, { status: 200 });
  } catch (error) {
    return NextResponse.json({ error: "Invalid JSON body provided" }, { status: 400 });
  }
}

export async function GET() {
  // Provide the sample response for verification/testing
  return NextResponse.json({
    name: "John Doe",
    email: "john@example.com",
    country: "United States",
    number: "+1 234 567 890",
    subject: "General Inquiry",
    message: "Hello, I would like to know more about your services.",
    pagefrom: "https://dinoustech.com/contact"
  }, { status: 200 });
}
