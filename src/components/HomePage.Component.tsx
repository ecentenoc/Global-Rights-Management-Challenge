import { Link } from "react-router-dom"

const Home = () => {
  return (
    <div className="container-fluid d-flex flex-column justify-content-center align-items-center text-center" style={{ minHeight: '80vh' }}>
      <h1 className="display-4 fw-bolder mb-3" style={{ color: '#2b2d42' }}>
        Global Rights Management
      </h1>
      <p className="lead text-muted mb-5" style={{ maxWidth: '600px' }}>
        Welcome to the Recklass Rekkids GRM platform. Upload your contract data to seamlessly cross-reference active music rights for our delivery partners.
      </p>
      <Link to="/upload" className="btn btn-primary btn-lg px-5 py-3 rounded-pill shadow-sm fw-bold">
        Get Started
      </Link>
    </div>
  )
}

export default Home