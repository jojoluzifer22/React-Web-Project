import api from "../lib/api";

export const login = (username:string, password:string)=>{

    return api.post("/auth/login" , {username, password} ,{withCredentials: true});

}

export const logout = ()=>{
    return api.post("/auth/logout", {}, {withCredentials: true});
}