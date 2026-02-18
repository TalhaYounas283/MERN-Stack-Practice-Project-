import { useEffect, useRef, useState } from "react";
import toast from "react-hot-toast";
import { userService } from "../Service/UserServices";
import { Button } from "../components/Home/Button";
import type { User } from "../Interface/Interface";
import { Navigation } from "../components/Home/Navigation";
import { RoleGuard } from "../components/Auth/RoleGuard";

export function User() {
  const [users, setUsers] = useState<User[]>([]);
  const didFetch = useRef(false);

  const areUsersEqual = (next: User[], prev: User[]) => {
    if (next.length !== prev.length) return false;
    return JSON.stringify(next) === JSON.stringify(prev);
  };

  const fetchUsers = async () => {
    try {
      const data = await userService.getAll();
      const nextUsers = Array.isArray(data) ? data : [];
      setUsers((prev) => (areUsersEqual(nextUsers, prev) ? prev : nextUsers));
    } catch (error) {
      toast.error("Could not load users.");
    }
  };
  useEffect(() => {
    if (didFetch.current) return;
    didFetch.current = true;
    console.log("Fetching users...");
    fetchUsers();
  }, []);

  const deleteUserHandler = async (id: number) => {
    if (!window.confirm("Delete this user?")) return;
    try {
      await userService.delete(id);
      setUsers(users.filter((u) => u.id !== id));
      toast.success("User deleted");
    } catch (error) {
      toast.error("Delete failed");
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">Users</h1>
        <RoleGuard allowedRoles={["ADMIN"]}>
          <Navigation label="Add User" to="/user/create" variant="primary" />
        </RoleGuard>
      </div>

      <div className="border border-gray-200 rounded overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="p-4 text-xs font-bold text-gray-500">NAME</th>
              <th className="p-4 text-xs font-bold text-gray-500">EMAIL</th>
              <th className="p-4 text-xs font-bold text-gray-500">ROLE</th>
              <th className="p-4 text-xs font-bold text-gray-500 text-right">
                ACTIONS
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {users.map((user) => (
              <tr key={user.id} className="hover:bg-gray-50">
                <td className="p-4 text-sm font-medium">{user.name}</td>
                <td className="p-4 text-sm text-gray-600">{user.email}</td>
                <td className="p-4 text-xs font-bold text-gray-500 uppercase">
                  {user.role || "USER"}
                </td>
                <td className="p-4 text-right flex justify-end gap-2">
                  <RoleGuard allowedRoles={["ADMIN"]}>
                    <Navigation
                      label="Edit"
                      to={`/user/update/${user.id}`}
                      variant="secondary"
                    />
                    <Button
                      label="Delete"
                      onClick={() => deleteUserHandler(user.id)}
                      variant="danger"
                    />
                  </RoleGuard>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
