import React from "react";

export const MainLayout: React.FC<React.PropsWithChildren> = ({children}) => {
  return (
    <div>
      <header style={{ backgroundColor: "#282c34", padding: 20, color: "white", fontSize: 30, textAlign: "center" }}>
        GitHub App
      </header>
      <main className="layout-center">
        {children}
      </main>
    </div>
  );
}