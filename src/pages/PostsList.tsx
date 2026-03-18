import { useQuery } from "@tanstack/react-query";
import Table from "../components/Table";
import type { Post } from "../types/post";

export default function PostsList() {
  const { data: posts = [], isLoading } = useQuery<Post[]>({
    queryKey: ["posts"],
    queryFn: () =>
      fetch("https://jsonplaceholder.typicode.com/posts").then((res) =>
        res.json()
      ),
  });

  if (isLoading) return <p>Loading posts...</p>;

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Posts</h2>

      <Table
        columns={["ID", "User ID", "Title", "Body"]}
        data={posts}
        renderRow={(post) => (
          <tr key={post.id} className="hover:bg-gray-50 border-b">
            <td className="px-4 py-2">{post.id}</td>
            <td className="px-4 py-2">{post.userId}</td>
            <td className="px-4 py-2">{post.title}</td>
            <td className="px-4 py-2">{post.body}</td>
          </tr>
        )}
      />
    </div>
  );
}