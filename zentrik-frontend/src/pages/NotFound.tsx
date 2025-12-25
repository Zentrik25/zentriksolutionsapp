import { Link } from "react-router-dom";

function NotFound() {
  return (
    <section className="section section-white">
      <div className="container container-sm" style={{ textAlign: "center" }}>
        <h1 className="section-title">404 – Page Not Found</h1>

        <p className="section-lead">
          The page you are looking for does not exist or may have been moved.
        </p>

        <Link to="/" className="btn btn-primary">
          Back to Home
        </Link>
      </div>
    </section>
  );
}

export default NotFound;
