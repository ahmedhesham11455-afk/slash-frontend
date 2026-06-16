import Sidebar from "./Sidebar";

interface LayoutProps {
  children: React.ReactNode;
}

function Layout({ children }: LayoutProps) {
  return (
    <div className="min-h-screen bg-black">
      <Sidebar />
      <main className="lg:mr-64 p-6">
        {children}
      </main>
    </div>
  );
}

export default Layout;