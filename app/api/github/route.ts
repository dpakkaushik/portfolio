import { NextResponse } from "next/server";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const username = searchParams.get("username") || "ADD_LATER";

  if (username === "ADD_LATER") {
    return NextResponse.json({ repos: [], error: "GitHub username not configured" });
  }

  try {
    const headers: HeadersInit = {
      Accept: "application/vnd.github.v3+json",
    };
    if (process.env.GITHUB_TOKEN) {
      headers["Authorization"] = `token ${process.env.GITHUB_TOKEN}`;
    }

    const res = await fetch(
      `https://api.github.com/users/${username}/repos?sort=updated&per_page=12&type=public`,
      { headers, next: { revalidate: 3600 } }
    );

    if (!res.ok) {
      return NextResponse.json({ repos: [], error: "GitHub API error" }, { status: res.status });
    }

    const data = await res.json();
    const repos = data.map((r: Record<string, unknown>) => ({
      id: r.id,
      name: r.name,
      description: r.description,
      url: r.html_url,
      stars: r.stargazers_count,
      forks: r.forks_count,
      language: r.language,
      topics: r.topics,
      updated: r.updated_at,
    }));

    return NextResponse.json({ repos });
  } catch {
    return NextResponse.json({ repos: [], error: "Fetch failed" }, { status: 500 });
  }
}
