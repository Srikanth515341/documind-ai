import { useAuthContext } from "../context/AuthContext";
import { login as apiLogin, register as apiRegister } from "../services/authService";

export const useAuth = () => {
  const { token, login, logout } = useAuthContext();

  const handleLogin = async (email: string, password: string) => {
    const data = await apiLogin(email, password);
    // server returns { token, user? } – store token
    login(data.token);
  };

  const handleRegister = async (email: string, password: string) => {
    const data = await apiRegister(email, password);
    login(data.token);
  };

  return { token, handleLogin, handleRegister, logout };
};
