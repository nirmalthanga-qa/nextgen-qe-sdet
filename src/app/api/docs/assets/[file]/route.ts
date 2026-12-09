import { readFileSync } from "node:fs";
import path from "node:path";
import { NextResponse } from "next/server";

const ALLOWED_ASSETS: Record<string, string> = {
  "swagger-ui.css": "text/css; charset=utf-8",
  "swagger-ui-bundle.js": "application/javascript; charset=utf-8",
  "swagger-ui-standalone-preset.js": "application/javascript; charset=utf-8",
};

export async function GET(
  _request: Request,
  context: { params: Promise<{ file: string }> }
) {
  const { file } = await context.params;
  const contentType = ALLOWED_ASSETS[file];

  if (!contentType) {
    return NextResponse.json({ error: "Asset not found" }, { status: 404 });
  }

  const assetPath = path.join(
    process.cwd(),
    "node_modules",
    "swagger-ui-dist",
    file
  );

  const content = readFileSync(assetPath);
  return new NextResponse(content, {
    status: 200,
    headers: {
      "Content-Type": contentType,
      "Cache-Control": "public, max-age=3600",
    },
  });
}
