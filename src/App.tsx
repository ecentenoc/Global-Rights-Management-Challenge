import { Routes, Route, Link } from "react-router-dom"
import Home from "./components/HomePage.Component"
import IngestionController from "./containers/IngestionController"
import QueryController from "./containers/QueryController"
import "./App.css"

function App() {
  return (
    <div className="container-fluid p-1">
      <nav className="navbar navbar-expand-lg navbar-dark glass-nav px-4 mb-4 rounded shadow-sm sticky-top">
        
        <Link className="navbar-brand fw-bold" to="/">
          Global Rights Management
        </Link>
        
        <div className="navbar-nav flex-row gap-3 ms-auto">
          <Link className="nav-link" to="/"> Home </Link>
          <Link className="nav-link" to="/upload"> Upload </Link>
          <Link className="nav-link" to="/search"> Search </Link>
        </div>
      </nav>
      
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/upload" element={<IngestionController />} />
        <Route path="/search" element={<QueryController />} />
      </Routes>
    </div>
  )
}

export default App