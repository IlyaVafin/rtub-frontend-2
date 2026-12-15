import { useContext } from "react";
import { userContext } from "./App";
import { Navigate, Outlet } from "react-router";

export default function ProtectedRoute() {
    const {user} = useContext(userContext)
    if(!user) {
        return <Navigate to="/" replace/>
    }
    return <Outlet/>
}