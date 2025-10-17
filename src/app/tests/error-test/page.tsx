import React from "react";

export async function generateError() {
  const isError = Math.random() > 0.5;
  if (isError) {
    throw new Error("Testing Error!");
  } else {
    return true;
  }
}

const ErrorTest = async () => {
  await generateError();

  return (
    <React.Fragment>
      <main>
        <p>Testing Error!</p>
      </main>
    </React.Fragment>
  );
};

export default ErrorTest;
