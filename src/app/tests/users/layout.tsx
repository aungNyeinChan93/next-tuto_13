import { Metadata } from "next";
import React, { ReactNode } from "react";

export const metadata: Metadata = {
  title: "test users",
  description: "this is test users page",
};

const TestUsersLayoutPage = async ({ children }: { children: ReactNode }) => {
  return (
    <React.Fragment>
      <main>{children}</main>
    </React.Fragment>
  );
};

export default TestUsersLayoutPage;
