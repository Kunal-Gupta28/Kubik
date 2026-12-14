import { useContext } from "react";
import LoginForm from "../../components/auth/LoginForm";
import { CaptainDataContext } from "../../context/CaptainContext";

const CaptainLogin = () => {
  const { setCaptain } = useContext(CaptainDataContext);

  return (
    <LoginForm
      role="captain"
      endpoint="/captains/login"
      redirectTo="/captains/home"
      onSuccess={(data) => setCaptain(data.captain)}
      title="Captain Partner Portal"
      subtitle="Sign in to manage trip requests and track your daily earnings"
      emailLabel="Captain Email"
      emailPlaceholder="captain@kubik.com"
      submitText="Start Driving"
      footer={{ text: "Want to drive with Kubik?", to: "/captains/register", label: "Register as Captain" }}
    />
  );
};

export default CaptainLogin;
