import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Contribute from "./pages/Contribute";
import Marketplace from "./pages/Marketplace";
import Wallet from "./pages/Wallet";

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-background text-slate-100 flex flex-col">
        {/* Navigation Bar */}
        <Navbar />

        {/* Main Routed Content */}
        <main className="flex-1 w-full">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/contribute" element={<Contribute />} />
            <Route path="/marketplace" element={<Marketplace />} />
            <Route path="/wallet" element={<Wallet />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
