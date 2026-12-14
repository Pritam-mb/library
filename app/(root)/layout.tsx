import React, { ReactNode } from "react";
import Header from "@/components/Header";

const Layout = ({ children }: { children: ReactNode }) => {
  return (
    <main className="flex min-h-screen flex-col items-center px-5 sm:px-10 md:px-16">
      <div className="mx-auto w-full max-w-5xl">
        <Header />
        <div className="py-10 pb-20">{children}</div>
      </div>
    </main>
  );
};

export default Layout;