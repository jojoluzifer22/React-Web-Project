import api from "../lib/api";

export const getCredit = () =>{
    return api.get('/credit' , {
        withCredentials: true
    });
}

export const topupCredit = ()=>{}