import { BrowserRouter, Routes, Route } from "react-router-dom"
import Home from "./views/Home"
import Square from "./views/Square"
import BmrCal from "./views/BmrCal"
import CarCal from "./views/CarCal"
import MoneyCal from "./views/MoneyCal"
import NotFound from "./views/NotFound"

function App() {
  return (
    <div>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/calculator/square" element={<Square />} />
          <Route path="/calculator/bmrCal" element={<BmrCal />} />
          <Route path="/calculator/carCal" element={<CarCal />} />
          <Route path="/calculator/moneyCal" element={<MoneyCal />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App