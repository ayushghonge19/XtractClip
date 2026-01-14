"use server";

export async function clipTweet(
  tweetUrl: string,
  start: string,
  end: string
) {
  const API_URL = process.env.NEXT_PUBLIC_API_URL;

  if (!API_URL) {
    throw new Error("NEXT_PUBLIC_API_URL is not defined");
  }

  const response = await fetch(`${API_URL}/clip`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ tweetUrl, start, end }),
  });

  if (!response.ok) {
    const text = await response.text();
    throw new Error(text || "Failed to clip video");
  }

  return response.json(); // { downloadUrl }
}
