import { useParams } from "react-router-dom";
import { UserForm } from "../components/Home/userForm";

export function UpdateUser() {
  const { id } = useParams();
  // If id is missing, you might want to redirect or show an error
  if (!id) return <div>Error: No ID provided</div>;

  return <UserForm mode="update" id={id} />;
}
