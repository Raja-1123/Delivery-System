import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/Login/Login";

import Orders from "./pages/Customer/Orders";
import OrderDetails from "./pages/Customer/OrderDetails";

import AddProduct from "./pages/Seller/AddProduct";

import DeliveryDashboard from "./pages/Delivery/DeliveryDashboard";
import FailedDelivery from "./pages/Delivery/FailedDelivery";

import OperationsDashboard from "./pages/Operations/OperationsDashboard";
import CaseWorkspace from "./pages/Operations/CaseWorkspace";
import ReattemptSchedule from "./pages/Operations/ReattemptSchedule";
import AIAssistance from "./pages/Operations/AIAssistance";
import CaseLifecycle from "./pages/Operations/CaseLifecycle";
import AuditView from "./pages/Operations/AuditView";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route path="/" element={<Login />} />

        {/* Customer */}
        <Route path="/customer/orders" element={<Orders />} />
        <Route path="/customer/order/:id" element={<OrderDetails />} />

        {/* Seller */}
        <Route path="/seller/add-product" element={<AddProduct />} />

        {/* Delivery */}
        <Route
          path="/delivery/dashboard"
          element={<DeliveryDashboard />}
        />
        <Route
          path="/delivery/failed-delivery"
          element={<FailedDelivery />}
        />

        {/* Operations */}
        <Route
          path="/operations/dashboard"
          element={<OperationsDashboard />}
        />

        <Route
          path="/operations/case-workspace"
          element={<CaseWorkspace />}
        />

        <Route
          path="/operations/reattempt"
          element={<ReattemptSchedule />}
        />

        <Route
          path="/operations/ai"
          element={<AIAssistance />}
        />

        <Route
          path="/operations/lifecycle"
          element={<CaseLifecycle />}
        />

        <Route
          path="/operations/audit"
          element={<AuditView />}
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;