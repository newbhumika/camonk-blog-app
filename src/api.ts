export const API_URL = "http://localhost:3001";

export const fetchBlogs = async () => {
  const res = await fetch(`${API_URL}/blogs`);
  if (!res.ok) throw new Error("Failed to fetch blogs");
  return res.json();
};
