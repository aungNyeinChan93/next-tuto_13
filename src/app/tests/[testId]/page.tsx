import { sleep } from "@/utils/time";
import React from "react";

const DetailTest = async ({
  params,
}: {
  params: Promise<{
    testId?: string;
  }>;
}) => {
  const { testId } = await params;
  await sleep({ sec: 3 });
  return (
    <React.Fragment>
      <main>
        <pre>{JSON.stringify(testId, null, 2)}</pre>
      </main>
    </React.Fragment>
  );
};

export default DetailTest;
