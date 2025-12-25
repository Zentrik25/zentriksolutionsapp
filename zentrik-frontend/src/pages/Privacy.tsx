function Privacy() {
  return (
    <section className="section section-white">
      <div className="container container-md">
        <h1 className="section-title">Privacy Policy</h1>

        <p className="section-lead">
          Zentrik Solutions is committed to protecting personal data and
          handling all information responsibly, transparently, and in
          compliance with applicable data protection laws and platform
          policies.
        </p>

        <div className="card">
          <h3>Information We Collect</h3>
          <p>
            We collect limited personal information necessary to deliver our
            services, including contact details, message metadata, and system
            configuration information provided by our clients or their users.
          </p>
        </div>

        <div className="card" style={{ marginTop: "2rem" }}>
          <h3>Use of WhatsApp Data</h3>
          <p>
            Zentrik Solutions uses the official WhatsApp Cloud API provided by
            Meta. All WhatsApp-related data is processed strictly in accordance
            with Meta’s platform policies and is used solely to support
            customer-initiated communication and approved operational workflows.
          </p>
        </div>

        <div className="card" style={{ marginTop: "2rem" }}>
          <h3>Data Sharing</h3>
          <p>
            We do not sell, rent, or trade personal data. Information is shared
            only with authorized service providers where required to operate
            our systems and only under appropriate data protection safeguards.
          </p>
        </div>

        <div className="card" style={{ marginTop: "2rem" }}>
          <h3>Data Security</h3>
          <p>
            We implement appropriate technical and organizational measures to
            protect data against unauthorized access, loss, or misuse. Access
            to data is restricted to authorized personnel only.
          </p>
        </div>
      </div>
    </section>
  );
}

export default Privacy;
