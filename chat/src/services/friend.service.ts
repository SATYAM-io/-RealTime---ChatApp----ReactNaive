import { authClient } from "@/utils/auth-client";
import { AuthClient } from "better-auth/client";

const API_URL = "http://192.168.1.7:3000/api";

async function getHeaders() {
  const cookie = authClient.getCookie?.() ?? "";
  return {
    "Content-Type": "application/json",
    ...(cookie ? { cookie: cookie } : {}),
  };
}

export const friendService = {
  getFriends: async () => {
    const headers = await getHeaders();
    const res = await fetch(`${API_URL}/friend/list`, {
      headers,
      method: "GET",
    });

    const data = await res.clone().json();
    if (!res.ok) throw new Error(data.message || "Failed to fetch Friends");
    return data;
  },
  discoverUsers: async (search: string = "") => {
    const headers = await getHeaders();
    const url = `${API_URL}/friend/discover?search=${encodeURIComponent(search)}`;
    try {
      const res = await fetch(url, {
        method: "GET",
        headers,
      });
      if (!res.ok) {
        const text = await res.text();
        console.error(
          "Discover users failed:",
          res.status,
          res.statusText,
          text,
        );
        throw new Error(`Failed to discover users: ${res.status} ${text}`);
      }
      return res.json();
    } catch (error) {
      console.error("Error fetching users:", error);
      throw error;
    }
  },
  sendFriendRequest: async (receiverId: string) => {
    const headers = await getHeaders();
    const res = await fetch(`${API_URL}/friend/request`, {
      method: "POST",
      headers,
      body: JSON.stringify({ receiverId }),
    });

    const data = await res.clone().json();
    if (!res.ok)
      throw new Error(data.message || "Failed to send friend request");
    return data;
  },
};
