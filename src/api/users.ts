// ...existing code...
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

const API_BASE_URL = 'https://localhost:5000';

interface LoginParams {
    login: string;
    password: string;
}

interface LoginResponse {
    token: string;
    id: string;
}

const userApi = createApi({
    reducerPath: 'userApi',
    baseQuery: fetchBaseQuery({
        baseUrl: API_BASE_URL,
        prepareHeaders: (headers) => {
            const token = localStorage.getItem('token');
            if (token) headers.set('Authorization', `Bearer ${token}`);
            return headers;
        },
    }),
    endpoints: (build) => ({
        login: build.mutation<LoginResponse, LoginParams>({
            query: (credentials) => ({
                url: '/auth/login',
                method: 'POST',
                body: credentials,
            }),
            async onQueryStarted(_, { queryFulfilled }) {
                try {
                    const { data } = await queryFulfilled;
                    if (data?.token) localStorage.setItem('token', data.token);
                } catch {
                    // ignore
                }
            },
        }),
        getProfile: build.query<{ id: string; login: string }, void>({
            query: () => ({ url: '/auth/me', method: 'GET' }),
        }),
    }),
});

export const { useLoginMutation, useGetProfileQuery } = userApi;
export default userApi;