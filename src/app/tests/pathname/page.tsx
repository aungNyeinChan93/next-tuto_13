import PathNameTest from "@/components/tests/PathNameTest";
import React from "react";

interface Props {
  searchParams: Promise<{
    [key: string]: string | string[];
  }>;
}

const PathNamePage = async ({ searchParams }: Props) => {
  return (
    <React.Fragment>
      <main>
        <pre>{searchParams && JSON.stringify(await searchParams, null, 2)}</pre>
        <PathNameTest />
      </main>
    </React.Fragment>
  );
};

export default PathNamePage;
