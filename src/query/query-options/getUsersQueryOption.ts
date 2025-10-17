import { queryOptions } from "@tanstack/react-query";



export function getUsersQueryOption() {
    return queryOptions({
        queryKey: ['users'],
        queryFn: getAllUsers
    })
};

export async function getAllUsers() {
    const { users } = await fetch(`/api/users`).then(res => res.json())
    return users
};
