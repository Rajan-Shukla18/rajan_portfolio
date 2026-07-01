import { BrowserRouter, Route, Routes } from "react-router-dom"
import { ThemeProvider } from "./context/ThemeContext"
import Home from "./pages/Home"
import EducationJourney from "./pages/EducationJourney"

function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <Routes>
          <Route index element={<Home />} />
          <Route path="/education-journey" element={<EducationJourney />} />
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  )
}

export default App