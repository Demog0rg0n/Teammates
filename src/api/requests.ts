import { UserRequest } from '@/types';
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

const API_BASE_URL = 'https://localhost:5000/requests'; 

interface RequestsParams {
    title: string;
    speciality: string;
    tags: [string];
}

type RequestsResponse = [UserRequest]

const requestsApi = createApi({
    baseQuery: fetchBaseQuery({
        baseUrl: API_BASE_URL,
    }),
    endpoints: (build) => ({
        getRequests: build.query<RequestsResponse, RequestsParams>({
        query: (params) => ({
            url: "/get",
            title: params.title,
            speciality: params.speciality,
            tags: params.tags
        }),
        }),
    })
})

export const {useGetRequestsQuery} = requestsApi;
export default requestsApi;