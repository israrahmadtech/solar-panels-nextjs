"use client";

import { Toaster } from "react-hot-toast";

const Providers = ({ children }: { children: React.ReactNode }) => {
  return (
    <>
      {children}
      <Toaster
        position="top-center"
        toastOptions={{
          duration: 4000,
          style: {
            borderRadius: "9999px",
            padding: "10px 18px",
            fontSize: "14px",
            fontWeight: 600,
          },
        }}
      />
    </>
  );
};

export default Providers;
