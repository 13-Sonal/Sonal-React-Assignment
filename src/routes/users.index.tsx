import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "@tanstack/react-router";
import { getUsers, deleteUser } from "../api/userApi";
import type { User } from "../types/user";

export default function UserList() {
  const navigate = useNavigate();
  const queryClient = useQueryClient()
  const { data, isLoading } = useQuery<User[]>({
    queryKey: ["users"],
    queryFn: getUsers,
  });

  const users = data ?? [];
  const deleteMutation = useMutation({
    mutationFn: deleteUser,
    onSuccess: (updatedUsers: User[]) => {
      queryClient.setQueryData(["users"], updatedUsers);
    },
  });

  const handleDelete = (id: number) => {
    const confirmDelete = window.confirm("Are you sure you want to delete?");
    if (confirmDelete) {
      deleteMutation.mutate(id);
    }
  };

  if (isLoading) return <p>Loading...</p>;

  return (
    <div style={{ padding: 20 }}>
      <h2>User List</h2>

      {users.length === 0 ? (
        <p>No users available</p>
      ) : (
        <table border={1} cellPadding={10} style={{ width: "100%" }}>
          <thead>
            <tr>
              <th>ID</th>
              <th>First Name</th>
              <th>Last Name</th>
              <th>Email</th>
              <th>Contact</th>
              <th>Address</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {users.map((user) => (
              <tr key={user.id}>
                <td>{user.id}</td>
                <td>{user.first_name}</td>
                <td>{user.last_name}</td>
                <td>{user.email}</td>
                <td>{user.contact_number}</td>
                <td>{user.address}</td>

                <td>
                  <button
                    onClick={() => navigate({ to: `/user/${user.id}/edit` })}
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => handleDelete(user.id)}
                    style={{ marginLeft: 10 }}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}