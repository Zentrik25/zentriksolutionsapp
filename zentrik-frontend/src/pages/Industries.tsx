import {
  Building2,
  GraduationCap,
  HeartPulse,
  Landmark,
  Layers,
  ShoppingCart,
  Truck
} from "lucide-react";

function Industries() {
  return (
    <section className="section section-white">
      <div className="container container-lg">
        {/* PAGE TITLE */}
        <h1 className="section-title icon-heading">
          <Layers size={28} />
          <span>Industries We Serve</span>
        </h1>

        <p className="section-lead">
          Zentrik Solutions works with organizations across multiple sectors
          where WhatsApp is a critical communication channel and requires
          structured, compliant, and well-governed use.
        </p>

        {/* INDUSTRIES */}
        <div className="grid grid-auto">
          <div className="card">
            <h3 className="icon-heading">
              <Landmark size={20} />
              <span>Financial Services</span>
            </h3>
            <p>
              Support for customer inquiries, service requests, and operational
              communication within regulated financial environments, with strict
              governance and auditability requirements.
            </p>
          </div>

          <div className="card">
            <h3 className="icon-heading">
              <HeartPulse size={20} />
              <span>Healthcare & Medical Services</span>
            </h3>
            <p>
              Structured WhatsApp communication for appointment coordination,
              patient inquiries, and operational messaging, designed with data
              protection and privacy considerations in mind.
            </p>
          </div>

          <div className="card">
            <h3 className="icon-heading">
              <ShoppingCart size={20} />
              <span>Retail & Consumer Services</span>
            </h3>
            <p>
              Controlled customer communication for order inquiries, support,
              and service workflows without unsolicited outreach or policy
              violations.
            </p>
          </div>

          <div className="card">
            <h3 className="icon-heading">
              <Truck size={20} />
              <span>Logistics & Transportation</span>
            </h3>
            <p>
              Operational messaging for delivery coordination, status updates,
              and exception handling integrated with backend systems and
              tracking platforms.
            </p>
          </div>

          <div className="card">
            <h3 className="icon-heading">
              <GraduationCap size={20} />
              <span>Education & Training</span>
            </h3>
            <p>
              Communication systems supporting student inquiries, enrollment
              processes, and administrative coordination using structured,
              opt-in messaging.
            </p>
          </div>

          <div className="card">
            <h3 className="icon-heading">
              <Building2 size={20} />
              <span>Public & Professional Services</span>
            </h3>
            <p>
              WhatsApp communication architectures for service requests,
              information dissemination, and operational coordination within
              policy and compliance boundaries.
            </p>
          </div>
        </div>

        {/* POSITIONING STATEMENT */}
        <div style={{ marginTop: "4rem" }}>
          <h2 className="section-title">Focused on Responsible Use</h2>

          <p className="section-lead">
            Across all industries, our work is guided by the same principles:
            customer-initiated communication, platform compliance, operational
            governance, and long-term system stability. We do not support use
            cases involving spam, bulk messaging, or unsolicited outreach.
          </p>
        </div>
      </div>
    </section>
  );
}

export default Industries;
