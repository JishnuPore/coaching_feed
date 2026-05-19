"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import { socket } from "../lib/socket";

export default function Home() {
  const [feeds, setFeeds] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchFeeds = async () => {
    try {
      const response = await axios.get("http://localhost:5000/feed");
      setFeeds(response.data);
      setError(null);
    } catch (err) {
      setError("Error loading feeds");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFeeds();

    socket.on("connect", () => {
      console.log("Reconnected");
    });

    socket.on("new-feed", (feed) => {
      setFeeds((prev) => [feed, ...prev]);
    });

    return () => {
      socket.off("connect");
      socket.off("new-feed");
    };
  }, []);

  if (loading) return <p className="p-4 text-gray-500">Loading...</p>;
  if (error) return <p className="p-4 text-red-500">{error}</p>;

  return (
    <main className="p-8 max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Coaching Feeds</h1>
      <div className="space-y-4">
        {feeds.length === 0 ? (
          <p className="text-gray-500">No feeds available.</p>
        ) : (
          feeds.map((feed) => (
            <div key={feed._id} className="p-6 border rounded-lg shadow-sm bg-white hover:shadow-md transition-shadow text-black">
              <h2 className="text-xl font-semibold mb-2 text-black">{feed.title}</h2>
              <p className="text-black mb-4">{feed.message}</p>
              <div className="text-sm text-gray-500">
                {new Date(feed.createdAt).toLocaleString()}
              </div>
            </div>
          ))
        )}
      </div>
    </main>
  );
}
