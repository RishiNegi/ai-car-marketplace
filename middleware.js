import arcjet, { shield, detectBot } from "@arcjet/next";
import { NextResponse } from "next/server";

// Create Arcjet middleware
const aj = arcjet({
  key: process.env.ARCJET_KEY || "dummy-key",
  rules: [
    shield({
      mode: "DRY_RUN",
    }),
    detectBot({
      mode: "DRY_RUN",
      allow: [
        "CATEGORY:SEARCH_ENGINE",
      ],
    }),
  ],
});

export default async function middleware(req) {
  // Run Arcjet first
  const decision = await aj(req);
  if (decision.isDenied()) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)",
    "/(api|trpc)(.*)",
  ],
};
