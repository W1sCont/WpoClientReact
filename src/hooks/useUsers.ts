import { useQuery } from '@tanstack/react-query';
import { userApi } from '../api/UserApi';

export const USER_QUERY_KEY = ["users"] as const;

export const useUsers = () => {
    return useQuery({
        queryKey: USER_QUERY_KEY,
        queryFn: userApi.getUsers
    });
}