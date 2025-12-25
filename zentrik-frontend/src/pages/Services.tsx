import { Link } from "react-router-dom";
import {
  Rocket,
  Gauge,
  ShieldCheck,
  RefreshCw,
  Network,
  CloudCog,
  Plug,
  Workflow,
} from "lucide-react";

function Services() {
  return (
    <section className="section section-white">
      <div className="container container-lg">
        <h1 className="section-title">Our Services</h1>

        <p className="section-lead">
          Zentrik Solutions delivers structured WhatsApp communication systems
          designed for compliance, operational reliability, and long-term
          scalability using the official WhatsApp Cloud API.
        </p>

        {/* CORE SERVICE AREAS */}
        <div className="grid grid-auto">
          <div className="card">
            <h3 className="icon-heading">
              <Network size={20} />
              <span>WhatsApp Communication Architecture</span>
            </h3>
            <p>
              Design of end-to-end WhatsApp communication architectures that
              support customer-initiated interactions, controlled message
              routing, escalation handling, and operational accountability
              across teams.
            </p>
          </div>

          <div className="card">
            <h3 className="icon-heading">
              <CloudCog size={20} />
              <span>Official WhatsApp Cloud API Implementation</span>
            </h3>
            <p>
              Configuration and deployment of the official WhatsApp Cloud API,
              including business verification support, message template setup,
              webhook processing, and alignment with Meta platform policies.
            </p>
          </div>

          <div className="card">
            <h3 className="icon-heading">
              <Plug size={20} />
              <span>Backend & Enterprise System Integration</span>
            </h3>
            <p>
              Secure integration of WhatsApp communication with internal
              platforms such as CRMs, customer support systems, databases, and
              workflow engines to enable end-to-end operational processes.
            </p>
          </div>

          <div className="card">
            <h3 className="icon-heading">
              <Workflow size={20} />
              <span>Conversation Flow & Governance Design</span>
            </h3>
            <p>
              Definition of structured conversation flows, access controls,
              escalation paths, and usage boundaries to ensure consistency,
              traceability, and policy-compliant operation.
            </p>
          </div>
        </div>

        {/* DELIVERY & OPERATIONS */}
        <div style={{ marginTop: "4rem" }}>
          <h2 className="section-title">Delivery & Operational Support</h2>

          <p className="section-lead">
            Our services extend beyond initial implementation to ensure
            continued stability, compliance, and performance throughout the
            system lifecycle.
          </p>

          <div className="grid grid-auto">
            <div className="card">
              <h3 className="icon-heading">
                <Rocket size={20} />
                <span>Implementation & Deployment</span>
              </h3>
              <p>
                Structured deployment of communication systems with documented
                configurations, testing, and controlled rollout to production
                environments.
              </p>
            </div>

            <div className="card">
              <h3 className="icon-heading">
                <Gauge size={20} />
                <span>Monitoring & Performance Management</span>
              </h3>
              <p>
                Ongoing monitoring of system performance, message throughput,
                and error handling to ensure reliable operation under real-world
                usage conditions.
              </p>
            </div>

            <div className="card">
              <h3 className="icon-heading">
                <ShieldCheck size={20} />
                <span>Compliance Oversight</span>
              </h3>
              <p>
                Continuous alignment with Meta platform policies and acceptable
                use standards, including review of use cases and enforcement of
                governance controls where required.
              </p>
            </div>

            <div className="card">
              <h3 className="icon-heading">
                <RefreshCw size={20} />
                <span>Continuous Improvement</span>
              </h3>
              <p>
                Iterative optimization of workflows and integrations as business
                requirements, message volume, and operational complexity evolve.
              </p>
            </div>
          </div>
        </div>

        {/* SERVICE BOUNDARIES */}
        <div style={{ marginTop: "4rem" }}>
          <h2 className="section-title">Service Boundaries & Responsible Use</h2>

          <p className="section-lead">
            Zentrik Solutions does not provide services related to spam,
            unsolicited messaging, bulk broadcasting, or policy-violating use
            cases. All solutions are designed to support legitimate,
            customer-initiated communication only.
          </p>
        </div>

        {/* CTA */}
        <div style={{ marginTop: "3rem" }}>
          <Link to="/contact" className="btn btn-primary">
            Discuss Your Requirements
          </Link>
        </div>
      </div>
    </section>
  );
}

export default Services;
