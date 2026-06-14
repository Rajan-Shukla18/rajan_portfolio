import { BrowserRouter, Route, Routes } from "react-router-dom"
import Home from "./pages/Home"
import EducationJourney from "./pages/EducationJourney"

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route index element={<Home />} />
          <Route path="/education-journey" element={<EducationJourney />} />
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App