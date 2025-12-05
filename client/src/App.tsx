import { BrowserRouter, Route, Routes } from "react-router-dom";
import { CreateRFP } from "./pages/CreateRFP";
import { Vendors } from "./pages/Vendors";
import { SendRFP } from "./pages/SendRFP";
import { Compare } from "./pages/Compare";
import { Sidebar } from "./components/SideBar";
import { Header } from "./components/Header";
import { Responses } from "./pages/Responses";
import { useState } from "react";

function App() {
  const [rfps, setRfpList] = useState([]);
  const [vendors, setVendors] = useState([]);
  const [responses, setResponses] = useState([
    {
      id: 1,
      vendor: "HP Solutions",
      total: "₹1,00,000",
      delivery: "7 days",
      warranty: "1 year",
      fullJson: {
        items: [{ name: "Laptop", qty: 10, price: 50000 }],
        delivery: "7 days",
        warranty: "1 year",
      },
    },
    {
      id: 2,
      vendor: "Dell Systems",
      total: "₹95,000",
      delivery: "10 days",
      warranty: "2 years",
      fullJson: {
        items: [{ name: "Laptop", qty: 10, price: 48000 }],
        delivery: "10 days",
        warranty: "2 years",
      },
    },
  ]);

  return (
    <BrowserRouter>
      <div className="flex h-screen flex-col font-outfit">
        <Header title="RFP Creator" />
        <div className="flex-1 flex">
          <Sidebar />
          <div className="flex-1 overflow-auto p-6 bg-gray-50">
            <Routes>
              <Route
                path="/"
                element={<CreateRFP rfpList={rfps} setRfpList={setRfpList} />}
              />
              <Route
                path="/vendors"
                element={<Vendors vendors={vendors} setVendors={setVendors} />}
              />
              <Route
                path="/send"
                element={<SendRFP rfps={rfps} vendors={vendors} />}
              />
              <Route
                path="/responses"
                element={<Responses responses={responses} />}
              />
              <Route
                path="/compare"
                element={<Compare rfps={rfps} responses={responses} />}
              />
            </Routes>
          </div>
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;
