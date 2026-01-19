import { useEffect, useState } from "react";

export default function BlogList() {
  const [blogs, setBlogs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("http://localhost:3001/blogs")
      .then(res => res.json())
      .then(data => {
        setBlogs(data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  if (loading) return <p className="text-center">Loading blogs...</p>;
  if (!blogs.length) return <p className="text-center text-red-500">No blogs found</p>;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {blogs.map(blog => (
        <div key={blog.id} className="border rounded shadow bg-white">
          <img src={blog.coverImage} alt={blog.title} className="w-full h-40 object-cover rounded-t" />
          <div className="p-4">
            <h2 className="font-bold text-lg mb-2">{blog.title}</h2>
            <p className="text-gray-600">{blog.description}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
