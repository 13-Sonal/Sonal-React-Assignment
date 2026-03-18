import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "@tanstack/react-router";
import { getUsers, deleteUser } from "../api/userApi";
import Table from "../components/Table";
import type { User } from "../types/user";

export default function UserList() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { data: users = [], isLoading } = useQuery<User[]>({
    queryKey: ["users"],
    queryFn: getUsers,
  });

  const deleteMutation = useMutation({
    mutationFn: deleteUser,
    onSuccess: (updatedUsers: User[]) => {
      queryClient.setQueryData(["users"], updatedUsers);
    },
  });

  const handleDelete = (id: number) => {
    if (window.confirm("Are you sure you want to delete?")) {
      deleteMutation.mutate(id);
    }
  };

  if (isLoading) return <p>Loading...</p>;

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">User List</h2>

      <Table
        columns={["ID", "First Name", "Last Name", "Email", "Contact", "Address", "Actions"]}
        data={users}
        renderRow={(user) => (
          <tr key={user.id} className="hover:bg-gray-50 border-b">
            <td className="px-4 py-2">{user.id}</td>
            <td className="px-4 py-2">{user.first_name}</td>
            <td className="px-4 py-2">{user.last_name}</td>
            <td className="px-4 py-2">{user.email}</td>
            <td className="px-4 py-2">{user.contact_number}</td>
            <td className="px-4 py-2">{user.address}</td>
            <td className="px-4 py-2">
              <button
                className="text-blue-500"
                onClick={() => navigate({ to: `/user/${user.id}/edit` })}
              >
                Edit
              </button>
              <button
                className="text-red-500 ml-2"
                onClick={() => handleDelete(user.id)}
              >
                Delete
              </button>
            </td>
          </tr>
        )}
      />
    </div>
  );
}