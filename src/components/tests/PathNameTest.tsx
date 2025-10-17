"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import React from "react";

const PathNameTest = () => {
  const path = usePathname();
  const searchParams = useSearchParams();
  const router = useRouter();

  return (
    <React.Fragment>
      <main>
        <pre>{JSON.stringify(path, null, 2)}</pre>
        <pre>{JSON.stringify(searchParams.getAll("name"), null, 2)}</pre>
      </main>
    </React.Fragment>
  );
};

export default PathNameTest;
