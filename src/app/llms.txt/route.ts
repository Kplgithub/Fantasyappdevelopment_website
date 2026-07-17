import { NextResponse } from "next/server";
import { getApiBase } from "@/utils/api";

export const dynamic = "force-dynamic";

export async function GET() {
  const baseUrl = "https://fantasyappdevelopment.com";

  // Fetch dynamic blogs from the API to display in the index
  let blogSection = "";
  try {
    const response = await fetch(`${getApiBase()}/blogs`);
    if (response.ok) {
      const resJson = await response.json();
      if (resJson.status && Array.isArray(resJson.data)) {
        // Only include active published blogs in the LLM index
        const activeBlogs = resJson.data.filter(
          (blog: any) => blog && blog.pageTitle && blog.status === "checked"
        );

        if (activeBlogs.length > 0) {
          blogSection = "\n## Blogs\n" + activeBlogs
            .map((blog: any) => `- [${blog.title}](${baseUrl}/blogs/${blog.pageTitle})`)
            .join("\n") + "\n";
        }
      }
    }
  } catch (error) {
    console.error("Error generating dynamic llms.txt blog list:", error);
  }

  // Compile the llms.txt markdown output
  const content = `# Fantasy App Development

> We design and develop premium, enterprise-grade custom fantasy sports applications for cricket, football, basketball, and more. Helping startups and enterprises launch fully scalable fantasy platforms.

## Core Pages
- [Homepage](${baseUrl}/)
- [Contact & Inquiry](${baseUrl}/contact)
- [All Blogs](${baseUrl}/blogs)

## Services
- [Fantasy Cricket App Development](${baseUrl}/services/fantasy-cricket-app-development)
- [Fantasy Football App Development](${baseUrl}/services/fantasy-football-app-development)
- [Fantasy Basketball App Development](${baseUrl}/services/fantasy-basketball-app-development)
- [Fantasy Hockey App Development](${baseUrl}/services/fantasy-hockey-app-development)
- [Fantasy Baseball App Development](${baseUrl}/services/fantasy-baseball-app-development)
${blogSection}`;

  return new NextResponse(content, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
    },
  });
}
