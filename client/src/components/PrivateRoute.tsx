import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useEffect } from "react";
import Loader from "./Loader";

const PrivateRoute = ()=>{

    const {user, loading} = useAuth();

    useEffect(()=>{

        console.log(user);

    },[]);

    if (loading) return <Loader />;

    return user ? <Outlet /> : <Navigate to="/" />;

}

export default PrivateRoute;