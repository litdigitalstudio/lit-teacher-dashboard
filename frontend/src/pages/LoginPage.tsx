import Login from "../components/Login";
import { useNavigate } from "react-router-dom";
import { useClientConfig } from "../context/useClientConfig";

export default function LoginPage() {
  const navigate = useNavigate();
  const { setJwt } = useClientConfig();
  const handleLogin = () => {
    setJwt(sessionStorage.getItem("jwt"));
    navigate("/");
  };
  return (
    <div className="login">
      <Login onLogin={handleLogin} />
    </div>
  );
}
