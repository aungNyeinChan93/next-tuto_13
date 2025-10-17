"use client";

import { getUsersQueryOption } from "@/query/query-options/getUsersQueryOption";
import { useQuery } from "@tanstack/react-query";
import React from "react";

const TestUsers = () => {
  const { data, error, isLoading } = useQuery({
    ...getUsersQueryOption(),
    staleTime: "static",
  });

  if (isLoading) return <>Loading ... </>;

  if (error) return <>{error?.message}</>;
  return (
    <React.Fragment>
      <main>
        <pre>{data && JSON.stringify(data, null, 2)}</pre>
      </main>
    </React.Fragment>
  );
};

export default TestUsers;
