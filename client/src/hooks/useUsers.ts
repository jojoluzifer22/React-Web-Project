import { useEffect, useState } from "react"
import api from "../lib/api"


export interface User {
    id : number;
    name: string;
    role: string;
    email: string;
    dob: string;
}

interface UsersResponse {
    data: User[];
    total: number;
}

export const useUsers = (page:number, limit:number, search:string, role:string )=> {

    const [users , setUsers] = useState<User[]>([]);
    const [total, setTotal] = useState(0);
    const [loading, setLoading] = useState(false);

    useEffect(()=>{

        let isMounted = true;

        const fetchUsers = async()=>{

            setLoading(true);
            try{

                const res = await api.get("/users", {
                    params: {page,limit,search,role}
                });
                if(isMounted){
                    setUsers(res.data.data);
                    setTotal(res.data.total);
                }

            }catch(err){

                console.log(err);

            }finally{
                if(isMounted) setLoading(false);
            }

            

        }

        fetchUsers();

        return ()=>{
            isMounted: false
        };

    }, [page,search,limit,role]);


    return {users,total,loading};

}