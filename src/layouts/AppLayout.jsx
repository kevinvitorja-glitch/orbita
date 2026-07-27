import "./AppLayout.css";
import Navbar from "../components/Navbar/Navbar";

function AppLayout({ children }) {
  return (
    <div className="app-layout">
      <main className="app-content">
       <div className="container">
         {children}
       </div>
     </main>
      <Navbar />
    </div>
  );
}

export default AppLayout;