import Navbar from "./Navbar";

const Layout = ({ children }) => (
  <div className="min-h-screen">
    <Navbar />
    <main className="mx-auto max-w-5xl px-4 py-8">{children}</main>
  </div>
);

export default Layout;