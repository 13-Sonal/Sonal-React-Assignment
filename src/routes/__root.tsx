import { Outlet, Link } from "@tanstack/react-router";

export default function Root() {
  return (
    <div>
      <nav>
        <Link to="/">Create User</Link> |{" "}
        <Link to="/index">User List</Link>
      </nav>

      <hr />

      <Outlet />
    </div>
  );
}