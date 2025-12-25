import { Link } from "react-router-dom";
import {
  MessageCircle,
  CloudCog,
  Plug,
  LineChart,
  Search,
  PencilRuler,
  Code,
  Settings,
  ShieldCheck,
  Workflow,
  Building2,
} from "lucide-react";

function Home() {
  return (
    <>
      {/* HERO — UNCHANGED */}
      <section className="hero">
        <div className="container container-lg">
          <h1>
            Compliance-First WhatsApp Communication Systems
            <br />
            Built for Operational Reliability and Scale
          </h1>

          <p>
            Zentrik Solutions designs, implements, and governs structured
            WhatsApp communication systems using the official WhatsApp Cloud API.
            Our solutions support customer-initiated conversations, controlled
            workflows, and secure integration with enterprise systems.
          </p>

          <div
            style={{
              display: "flex",
              gap: "1.5rem",
              marginTop: "2.5rem",
              flexWrap: "wrap",
            }}
          >
            <Link to="/contact" className="btn btn-primary">
              Request a Consultation
            </Link>

            <Link to="/services" className="btn btn-secondary">
              Explore Our Capabilities
            </Link>
          </div>
        </div>
      </section>

      {/* TRUST / POSITIONING */}
      <section className="section section-white">
        <div className="container container-lg">
          <h2 className="section-title">
            Designed for Organizations That Take Communication Seriously
          </h2>

          <p className="section-lead">
            WhatsApp is a critical business channel. Without structure and
            governance, it becomes a liability. We help organizations transform
            WhatsApp into a controlled, compliant, and scalable operational
            system.
          </p>

          <div className="grid grid-auto">
            <div className="card">
              <h3 className="icon-heading">
                <ShieldCheck size={20} />
                <span>Compliance by Design</span>
              </h3>
              <p>
                Every system is built using the official WhatsApp Cloud API and
                aligned with Meta platform policies, opt-in requirements, and
                acceptable use standards.
              </p>
            </div>

            <div className="card">
              <h3 className="icon-heading">
                <Workflow size={20} />
                <span>Operational Governance</span>
              </h3>
              <p>
                We design message routing, escalation paths, and access controls
                to ensure accountability and consistent customer handling.
              </p>
            </div>

            <div className="card">
              <h3 className="icon-heading">
                <Building2 size={20} />
                <span>Enterprise-Ready Architecture</span>
              </h3>
              <p>
                Our solutions integrate with CRMs, databases, and internal
                systems to support end-to-end business processes.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CORE CAPABILITIES */}
      <section className="section section-light">
        <div className="container container-lg">
          <h2 className="section-title">Core Capabilities</h2>

          <div className="grid grid-auto">
            <div className="card">
              <h3 className="icon-heading">
                <MessageCircle size={20} />
                <span>WhatsApp Workflow Design</span>
              </h3>
              <p>
                Structured conversation flows that respond to user-initiated
                messages, route requests correctly, and support customer service
                and operational use cases.
              </p>
            </div>

            <div className="card">
              <h3 className="icon-heading">
                <CloudCog size={20} />
                <span>Official Cloud API Implementation</span>
              </h3>
              <p>
                Setup and configuration of the WhatsApp Cloud API, including
                templates, webhooks, message handling logic, and policy
                compliance.
              </p>
            </div>

            <div className="card">
              <h3 className="icon-heading">
                <Plug size={20} />
                <span>Backend & System Integration</span>
              </h3>
              <p>
                Secure integration with enterprise systems such as CRMs,
                ticketing platforms, and internal databases.
              </p>
            </div>

            <div className="card">
              <h3 className="icon-heading">
                <LineChart size={20} />
                <span>Monitoring & Continuous Improvement</span>
              </h3>
              <p>
                Performance monitoring, reporting, and ongoing optimization as
                communication volume and complexity grow.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* DELIVERY MODEL */}
      <section className="section section-white">
        <div className="container container-lg">
          <h2 className="section-title">Our Delivery Model</h2>

          <p className="section-lead">
            We follow a structured, transparent delivery approach that reduces
            risk and ensures long-term system stability.
          </p>

          <div className="grid grid-auto">
            <div className="card">
              <h3 className="icon-heading">
                <Search size={20} />
                <span>Assess</span>
              </h3>
              <p>
                We assess your business processes, customer journey, and current
                communication challenges to define clear requirements.
              </p>
            </div>

            <div className="card">
              <h3 className="icon-heading">
                <PencilRuler size={20} />
                <span>Design</span>
              </h3>
              <p>
                We design workflows, escalation logic, integrations, and
                governance rules aligned with operational realities.
              </p>
            </div>

            <div className="card">
              <h3 className="icon-heading">
                <Code size={20} />
                <span>Implement</span>
              </h3>
              <p>
                We implement the system using official APIs, secure
                infrastructure, and documented configurations.
              </p>
            </div>

            <div className="card">
              <h3 className="icon-heading">
                <Settings size={20} />
                <span>Operate & Optimize</span>
              </h3>
              <p>
                We support deployment, monitor performance, and continuously
                refine the system as usage evolves.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* COMPLIANCE STATEMENT */}
      <section className="section section-light">
        <div className="container container-md">
          <h2 className="section-title">Responsible & Compliant Use</h2>

          <p className="section-lead">
            Zentrik Solutions does not support spam, unsolicited messaging, or
            policy-violating use cases. All systems are designed to support
            customer-initiated communication and approved operational workflows
            only.
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="section section-white">
        <div className="container container-sm">
          <h2 className="section-title">
            Start With a Structured Conversation
          </h2>

          <p className="section-lead">
            If your organization depends on WhatsApp for customer communication
            and requires structure, compliance, and scalability, we are ready
            to engage.
          </p>

          <Link to="/contact" className="btn btn-primary">
            Contact Zentrik Solutions
          </Link>
        </div>
      </section>
    </>
  );
}

export default Home;
