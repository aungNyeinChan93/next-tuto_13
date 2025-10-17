import { sleep } from "@/utils/time";
import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
    const searchParams = request.nextUrl.searchParams;
    const pathname = request.nextUrl.pathname;
    const name = searchParams.getAll('name')

    const page = searchParams.get('page') as string || '1';
    const limit = searchParams.get('limit') as string || '10';
    const skip = (Number(page) - 0) * Number(limit);


    // users
    // const { users: [{ hair }, sec] } = await fetch(`https://dummyjson.com/users`, { cache: 'force-cache' }).then(res => res.json());
    const { users } = await fetch(`https://dummyjson.com/users`, { cache: 'force-cache' }).then(res => res.json());

    return NextResponse.json({ name, pathname, page, limit, skip, users });

};

