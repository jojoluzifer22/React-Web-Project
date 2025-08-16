export interface User{
    name: string;
    id: number;
    email: string;
    dob: string;
    role: string;
}

export interface AuthContextType{
    user:User | null;
    setUser: (user:User | null) => void;
    loading: boolean;
    setLoading: (loding: boolean)=> void;
}