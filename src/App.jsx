import { Routes, Route } from "react-router-dom";
import Header from "./component/Header";
import Home from "./component/Home";
import Service from "./component/Service";
import Room from "./component/Room";
import Customer from "./component/Customer";
import Footer from "./component/Footer";
const App = () => {
  return (
    <>
      <Header />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/service" element={<Service />} />
        <Route path="/room" element={<Room />} />
        <Route path="/customer" element={<Customer />} />
      </Routes>

      <Footer />
    </>
  );
};

export default App;
