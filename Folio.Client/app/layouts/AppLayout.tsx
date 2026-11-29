import { Outlet, useNavigate } from "react-router";
import AppSidebar from "../components/AppSidebar";
import AppTopBar from "../components/AppTopBar";
import { useEffect, useState } from "react";
import Spinner from "../components/Spinner";
import { getUsernameService } from "../api/getUsernameService";

function AppLayout() {
  const navigate = useNavigate();
  const [userEmail, setUserEmail] = useState<string | undefined>(undefined);

  const getUsername = async () => {

    try {
      const response = await getUsernameService();

      if(response.ok){
        const ue = await response.text();
        setUserEmail(ue);
      }
      else {
        navigate(`/login`);
      }
    }
    catch(error){
      navigate('/login');
    }
  }

  useEffect(() => {
    getUsername();
  }, []);


  if(userEmail === undefined){
    return (
      <div className="flex flex-col h-screen w-screen items-center justify-around">
        <Spinner message="Checking Authorization"/>
      </div>
    )
  }

  return (
    <div className="flex flex-col h-screen w-screen">
        <AppTopBar email={userEmail}/>
      <div className="flex flex-row h-full">
          <AppSidebar/>
        <div className="p-4 grow">
          <Outlet/>
        </div>
      </div>
    </div>
  )
}

export default AppLayout;
