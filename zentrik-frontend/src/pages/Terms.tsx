function Terms() {
  return (
    <section className="section section-white">
      <div className="container container-md">
        <h1 className="section-title">Terms of Service</h1>

        <p className="section-lead">
          These terms govern the use of services provided by Zentrik Solutions.
          By engaging our services, you agree to the conditions outlined below.
        </p>

        <div className="card">
          <h3>Scope of Services</h3>
          <p>
            Zentrik Solutions provides consulting, system design, integration,
            and support services related to WhatsApp automation and backend
            communication systems. Specific deliverables are defined per
            engagement.
          </p>
        </div>

        <div className="card" style={{ marginTop: "2rem" }}>
          <h3>Client Responsibilities</h3>
          <p>
            Clients are responsible for providing accurate information,
            maintaining access to required platforms, and complying with
            applicable laws and platform policies.
          </p>
        </div>

        <div className="card" style={{ marginTop: "2rem" }}>
          <h3>Compliance and Acceptable Use</h3>
          <p>
            All systems are built using official APIs and must be used in
            accordance with WhatsApp policies and relevant regulations. Misuse
            or non-compliant usage may result in suspension of services.
          </p>
        </div>

        <div className="card" style={{ marginTop: "2rem" }}>
          <h3>Limitation of Liability</h3>
          <p>
            Zentrik Solutions is not liable for indirect damages, platform policy
            changes, or third-party service interruptions beyond our control.
          </p>
        </div>
      </div>
    </section>
  );
}

export default Terms;
