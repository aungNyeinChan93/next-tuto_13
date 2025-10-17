import { Metadata } from "next";
import React from "react";

export const generateMetadata = async ({
  params,
}: {
  params: Promise<{ userId: string }>;
}): Promise<Metadata> => {
  const { userId } = await params;
  const { firstName, company } = await fetch(
    `https://dummyjson.com/users/${userId}`
  ).then((res) => res.json());
  return {
    title: ` user - ${firstName}`,
    description: `${JSON.stringify(company)}`,
  };
};

export async function getUserById(userId: string) {
  const user = await fetch(`https://dummyjson.com/users/${userId}`).then(
    (res) => res.json()
  );
  return user;
}

const DetailUserPage = async ({
  params,
}: {
  params: Promise<{
    userId: string;
  }>;
}) => {
  const { userId } = await params;
  const user = await getUserById(userId);

  return (
    <React.Fragment>
      <pre>{JSON.stringify(user, null, 2)}</pre>
    </React.Fragment>
  );
};

export default DetailUserPage;
