"use client";

import React, { useEffect } from "react";

interface Props {
  error: Error & { digest?: string };
  reset: () => void;
}

const GlobalErrorFallback = ({ error, reset }: Props) => {
  useEffect(() => {
    console.error(error?.message);
  }, [error]);
  return (
    <React.Fragment>
      <main className="w-full min-h-screen flex justify-center items-center">
        <div className="flex flex-col gap-3">
          <p className="text-xl text-red-500 p-2 font-semibold">
            {error && error?.message}
          </p>
          <button
            className="px-4 py-2 rounded "
            type="button"
            onClick={() => reset()}
          >
            Refresh
          </button>
        </div>
      </main>
    </React.Fragment>
  );
};

export default GlobalErrorFallback;
