"use client";
import React from "react";
import useSWR from "swr";

export type Comment = {
  id: number;
  body: string;
};

export async function getAllComments(...arg: any): Promise<Comment[]> {
  const { comments } = await fetch(arg).then((res) => res.json());
  return comments;
}

const CommentsPage = () => {
  const { data, error, isLoading, mutate } = useSWR(
    `https://dummyjson.com/comments`,
    getAllComments,
    {}
  );

  if (isLoading) return <>Loading ... </>;
  if (error) return <>{error}</>;
  return (
    <React.Fragment>
      <main>
        <button onClick={() => mutate()}>Refresh</button>
        <pre>{JSON.stringify(data, null, 2)}</pre>
      </main>
    </React.Fragment>
  );
};

export default CommentsPage;
