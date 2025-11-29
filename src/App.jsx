import { NotFound } from "./pages/NotFound"
import { Home } from "./pages/Home"
import { BrowserRouter, Routes, Route } from "react-router-dom"





function App() {
 

  return (<><Home></Home>
       
  </>)

}
export default App

/*  <BrowserRouter>
  <Routes>
    <Route index element={<Home></Home>}></Route>
    <Route path="*" element={<NotFound></NotFound>}></Route>
  </Routes>
  </BrowserRouter>
  */