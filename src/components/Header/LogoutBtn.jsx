import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import authService from "../../appwrite/auth";
import { logout } from "../../store/authSlice";

function LogoutBtn() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      // 1️⃣ Appwrite logout
      await authService.logout();

      // 2️⃣ Redux logout (PLAIN ACTION)
      dispatch(logout());

      // 3️⃣ Redirect
      navigate("/login");
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  return (
    <button
      onClick={handleLogout}
      className="px-6 py-2 rounded-2xl hover:text-red-600"
    >
      Logout
    </button>
  );
}

export default LogoutBtn;
