import {createApi, fetchBaseQuery} from "@reduxjs/toolkit/query/react";

export const authAPI = createApi({
    reducerPath: "authAPI",
    baseQuery: fetchBaseQuery({baseUrl: "https://fakestoreapi.com/auth"}),
    endpoints : (builder) => ({
        login : builder.mutation({
            query : (body) => ({
                 url: "/login",
                 method: "POST",
                 body
            })
        })
    })
 })

 export const {useLoginMutation} = authAPI
 