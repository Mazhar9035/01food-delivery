// import React, { useState } from "react";
// import Navbar from "./components/Navbar/Navbar";
// import { Route, Routes } from "react-router-dom";
// import Home from "./pages/Home/Home";
// import Cart from "./pages/Cart/Cart";
// import PlaceOrder from "./pages/PlaceOrder/PlaceOrder";
// import Footer from "./components/Footer/Footer";
// import LoginPopup from "./components/LoginPopup/LoginPopup";
// import Contact from "./components/Contact/Contact"; // <-- Import Contact

// const App = () => {
//   const [ShowlLogin, setShowLogin] = useState(false);
//   return (
//     <>
//       {ShowlLogin ? <LoginPopup setShowLogin={setShowLogin} /> : <></>}
//       <div className="app">
//         <Navbar setShowLogin={setShowLogin} />
//         <Routes>
//           <Route path="/" element={<Home />} />
//           <Route path="/Cart" element={<Cart />} />a
//           <Route path="/order" element={<PlaceOrder />} />
//           <Route path="/contact" element={<Contact />} />
//         </Routes>
//       </div>
//       <Footer />
//     </>
//   );
// };

// export default App;

import React, { useState } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar/Navbar";
import Home from "./pages/Home/Home";
import Cart from "./pages/Cart/Cart";
import PlaceOrder from "./pages/PlaceOrder/PlaceOrder";
import Contact from "./components/Contact/Contact"; // ✅ Import
import Footer from "./components/Footer/Footer";
import LoginPopup from "./components/LoginPopup/LoginPopup";

const App = () => {
  const [ShowlLogin, setShowLogin] = useState(false);
  const location = useLocation(); // ✅ to conditionally show Footer

  return (
    <>
      {ShowlLogin && <LoginPopup setShowLogin={setShowLogin} />}
      <div className="app">
        <Navbar setShowLogin={setShowLogin} />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/order" element={<PlaceOrder />} />
          <Route path="/contact" element={<Contact />} /> {/* ✅ New Route */}
        </Routes>
      </div>
      {location.pathname !== "/contact" && <Footer />}{" "}
      {/* ✅ Hide Footer on Contact */}
    </>
  );
};

export default App;
