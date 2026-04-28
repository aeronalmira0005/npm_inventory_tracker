import { logoutUser } from "../api/logout";

export default function LogoutButton() {
  return (
    <button onClick={logoutUser}>
      Logout
    </button>
  );
}