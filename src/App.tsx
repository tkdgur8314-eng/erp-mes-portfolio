import { Routes, Route } from 'react-router-dom'
import AppLayout from './layout/AppLayout'
import Dashboard from './pages/Dashboard'
import SalesOrders from './pages/SalesOrders'
import ProductionPlan from './pages/ProductionPlan'
import Inventory from './pages/Inventory'
import EquipmentMonitor from './pages/EquipmentMonitor'
import ProductionRecord from './pages/ProductionRecord'

function App() {
  return (
    <Routes>
      <Route path="/" element={<AppLayout />}>
        <Route index element={<Dashboard />} />
        <Route path="orders" element={<SalesOrders />} />
        <Route path="production-plan" element={<ProductionPlan />} />
        <Route path="inventory" element={<Inventory />} />
        <Route path="equipment" element={<EquipmentMonitor />} />
        <Route path="production-record" element={<ProductionRecord />} />
      </Route>
    </Routes>
  )
}

export default App
