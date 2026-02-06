import { isAuthenticated } from "./Auth";
import { Navigate } from "react-router-dom";

export const Privateroutes = ({children}) =>{
      if (isAuthenticated())
      {
         return children;
      }
      else
      {
         return <Navigate to="/Login" />;
      }
}