import {
  Info,
  Users,
  Wrench,
  Workflow,
  ShieldCheck,
  Gauge,
  TrendingUp,
  Building2,
  ClipboardCheck,
  Network
} from "lucide-react";

function About() {
  return (
    <section className="section section-white">
      <div className="container container-lg">
        {/* PAGE TITLE */}
        <h1 className="section-title icon-heading">
          <Info size={28} />
          <span>About Zentrik Solutions</span>
        </h1>

        <p className="section-lead">
          Zentrik Solutions is a technology services company specializing in the
          design and implementation of compliant, structured WhatsApp
          communication systems for organizations that require reliability,
          governance, and scale.
        </p>

        {/* WHO WE ARE */}
        <div className="grid grid-auto">
          <div className="card">
            <h3 className="icon-heading">
              <Users size={20} />
              <span>Who We Are</span>
            </h3>
            <p>
              We operate as a systems integrator focused on transforming WhatsApp
              from an informal messaging channel into a controlled business
              communication platform. Our work emphasizes stability, compliance,
              and operational accountability.
            </p>
          </div>

          <div className="card">
            <h3 className="icon-heading">
              <Wrench size={20} />
              <span>What We Do</span>
            </h3>
            <p>
              We design, implement, and support WhatsApp communication
              architectures using the official WhatsApp Cloud API, integrated
              with backend systems such as CRMs, databases, and internal
              platforms.
            </p>
          </div>

          <div className="card">
            <h3 className="icon-heading">
              <Workflow size={20} />
              <span>How We Work</span>
            </h3>
            <p>
              Our delivery model follows a structured lifecycle covering
              assessment, system design, implementation, governance setup, and
              ongoing optimization. Each engagement is documented, reviewed, and
              aligned with platform policies.
            </p>
          </div>
        </div>

        {/* PRINCIPLES */}
        <div style={{ marginTop: "4rem" }}>
          <h2 className="section-title icon-heading">
            <ClipboardCheck size={26} />
            <span>Our Operating Principles</span>
          </h2>

          <div className="grid grid-auto">
            <div className="card">
              <h3 className="icon-heading">
                <ShieldCheck size={20} />
                <span>Compliance First</span>
              </h3>
              <p>
                All systems are built using official APIs and aligned with Meta
                platform policies, data protection requirements, and acceptable
                use standards. We do not support spam or unsolicited messaging.
              </p>
            </div>

            <div className="card">
              <h3 className="icon-heading">
                <Gauge size={20} />
                <span>Operational Reliability</span>
              </h3>
              <p>
                We design systems that perform consistently under real-world
                usage, with clear escalation paths, monitoring, and error
                handling.
              </p>
            </div>

            <div className="card">
              <h3 className="icon-heading">
                <TrendingUp size={20} />
                <span>Long-Term Scalability</span>
              </h3>
              <p>
                Architectures are designed to scale as message volume and
                operational complexity increase, without requiring constant
                redesign or unstable workarounds.
              </p>
            </div>
          </div>
        </div>

        {/* CLIENT FIT */}
        <div style={{ marginTop: "4rem" }}>
          <h2 className="section-title icon-heading">
            <Network size={26} />
            <span>Who We Work With</span>
          </h2>

          <p className="section-lead">
            We work with organizations that view WhatsApp as a critical business
            channel and require structured, compliant, and well-governed
            communication systems.
          </p>

          <div className="grid grid-auto">
            <div className="card">
              <h3 className="icon-heading">
                <Building2 size={20} />
                <span>Enterprises & Growing Organizations</span>
              </h3>
              <p>
                Companies that need reliable customer communication across
                support, operations, and service workflows.
              </p>
            </div>

            <div className="card">
              <h3 className="icon-heading">
                <ClipboardCheck size={20} />
                <span>Operations & Compliance Teams</span>
              </h3>
              <p>
                Teams responsible for ensuring platform compliance, data
                protection, and controlled use of messaging systems.
              </p>
            </div>

            <div className="card">
              <h3 className="icon-heading">
                <Network size={20} />
                <span>Technology & Integration Teams</span>
              </h3>
              <p>
                Internal teams seeking structured integration of WhatsApp with
                existing systems and business processes.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
