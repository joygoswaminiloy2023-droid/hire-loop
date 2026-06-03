import { auth } from "@/lib/auth"; // Ensure this matches your actual auth.js location

export const GET = async (req) => {
  try {
    return await auth.handler(req);
  } catch (error) {
    console.error("Better Auth GET handling error:", error);
    return new Response(JSON.stringify({ error: "Internal Auth Error" }), { status: 500 });
  }
};

export const POST = async (req) => {
  try {
    return await auth.handler(req);
  } catch (error) {
    console.error("Better Auth POST handling error:", error);
    return new Response(JSON.stringify({ error: "Internal Auth Error" }), { status: 500 });
  }
};