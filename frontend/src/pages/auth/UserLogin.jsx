import LoginForm from "../../components/auth/LoginForm";
import { useUserContext } from "../../context/UserContext";

const UserLogin = () => {
  const { setUser } = useUserContext();

  return (
    <LoginForm
      role="rider"
      endpoint="/users/login"
      redirectTo="/home"
      onSuccess={(data) => setUser(data.user)}
      title="Rider Sign In"
      subtitle="Access your Kubik account to book instant rides"
      emailLabel="Email Address"
      emailPlaceholder="rider@kubik.com"
      submitText="Sign In & Ride"
      footer={{ text: "New to Kubik Taxi?", to: "/users/register", label: "Create Rider Account" }}
    />
  );
};

export default UserLogin;
