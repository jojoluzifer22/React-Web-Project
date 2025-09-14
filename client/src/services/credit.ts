import api from "../lib/api";

export const getCredit = () => {
    return api.get('/api/credit', {
        withCredentials: true
    });
}

export const topupCredit = (amount: number) => {

    return api.post('/api/credit/topup', { amount }, { withCredentials: true });
}