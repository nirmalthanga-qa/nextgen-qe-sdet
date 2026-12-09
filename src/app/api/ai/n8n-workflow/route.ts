import { readFile } from "node:fs/promises";
import path from "node:path";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const workflowPath = path.join(
      process.cwd(),
      "n8n",
      "ci-failure-triage-workflow.json"
    );
    const jsonContent = await readFile(workflowPath, "utf8");

    return new NextResponse(jsonContent, {
      status: 200,
      headers: {
        "Content-Type": "application/json; charset=utf-8",
        "Content-Disposition":
          'attachment; filename="nextgen-qe-ci-failure-triage-workflow.json"',
        "Cache-Control": "no-store",
      },
    });
  } catch {
    return NextResponse.json(
      { error: "n8n workflow template not found" },
      { status: 404 }
    );
  }
}
