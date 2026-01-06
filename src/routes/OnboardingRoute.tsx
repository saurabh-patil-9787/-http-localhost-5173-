import { Navigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { gymApi } from "../services/gymApi";

const OnboardingRoute = ({ children }: { children: React.ReactNode })=> {
  const [loading, setLoading] = useState(true);
  const [hasGym, setHasGym] = useState(false);

  useEffect(() => {
    gymApi
      .getMyGym()
      .then(() => setHasGym(true))
      .catch(() => setHasGym(false))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div>Checking gym setup...</div>;

  if (!hasGym) return <Navigate to="/setup-gym" replace />;

  return children;
};

export default OnboardingRoute;
