import { useState } from "react";

// Create a list for the four procedures by creating an array

const procedures = [
  {
    id: "breast",
    title: "Breast Surgeries",
    color: "#e05c8a",
    tagline: "Compassionate care for every stage",
  },
  {
    id: "thyroid",
    title: "Thyroid Surgeries",
    color: "#4a9eca",
    tagline: "Precision surgery for optimal health",
  },
  {
    id: "paediatric",
    title: "Paediatric Surgeries",
    color: "#f5a623",
    tagline: "Gentle hands. Expert care.",
  },
  {
    id: "orthopedic",
    title: "Orthopedic Surgeries",
    color: "#2ecc8a",
    tagline: "Restoring movement. Rebuilding lives.",
  },
];

// Create the small card component

function ProcedureCard({ proc, onClick }) {
  return (
    <div
      onClick={onClick}
      style={{
        background: "white",
        borderRadius: "16px",
        padding: "1.5rem",
        cursor: "pointer",
        borderTop: `4px solid ${proc.color}`,
        boxshadow: "0 4px 20px rgba(0,0,0,0,0.08)",
      }}
    >
      <h3
        stlye={{
          color: "#1a1f2e",
          marginBottom: "0.5rem",
        }}
      >
        {proc.title}
      </h3>
      <p stlye={{ color: "#6b7280", fontSize: "0.085rem" }}>{proc.tagline}</p>
      <p style={{ color: proc.color, fontWeight: "600", marginTop: "1rem" }}>
        View Procedures →
      </p>
    </div>
  );
}

// Create a Landing page for the Department
function DepartmentPage({ onSelect }) {
  return (
    <div>
      <div
        style={{
          background: "linear-gradient(135deg, #1a3a7a, #2a5298)",
          color: "white",
          padding: "3rem 3rem",
        }}
      >
        <h1
          style={{
            fontSize: "2.5rem",
            marginBottom: "1rem",
          }}
        >
          Surgery Department
        </h1>
        <p
          style={{
            opacity: 0.85,
            maxWidth: "600px",
            margin: "0 auto",
            textAlign: "center",
          }}
        >
          World-class Surgical care delivered with compassion and precision.
        </p>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplatesColumns: "repeat(autofill, minmax(220px, 1fr))",
          gap: "1.25rem",
          maxWidth: "1000px",
          margin: "2rem auto",
          padding: "0 2rem",
        }}
      >
        {procedures.map((proc) => (
          <ProcedureCard
            key={proc.id}
            proc={proc}
            onClick={() => onSelect(proc.id)}
          />
        ))}
      </div>
    </div>
  );
}

// Creating the detailed Page

function ProcedurePage({ proc, onBack }) {
  return (
    <div>
      <div
        style={{
          background: proc.color,
          color: "white",
          padding: "3rem 2rem",
        }}
      >
        <button
          onClick={onBack}
          style={{
            background: "rgba(255,255,255,0.2)",
            border: "none",
            color: "white",
            padding: "0.5rem 1rem",
            borderradius: "8px",
            cursor: "pointer",
            marginButton: "1.5rem",
            display: "block",
          }}
        >
          ← Back to Surgery Department
        </button>
        <h1 style={{ fontSize: "2rem" }}>{proc.title}</h1>
        <p style={{ opacity: 0.85, marginTop: "0.5rem" }}>{proc.tagline}</p>
      </div>
      <div style={{ maxWidth: "800px", margin: "2rem auto" }}>
        <div
          style={{
            background: "white",
            borderRadius: "16px",
            padding: "2rem",
            borderLeft: `5px solid ${proc.color}`,
            boxShadow: "0 2px 12px rgba(0,0,0,0.06)",
          }}
        >
          <h2 style={{ marginBottom: "1rem" }}>About This Service</h2>
          <p style={{ color: "#4b5563", lineHeight: 1.75 }}>
            Our {proc.title} unit delivers expert, evidence-based care tailored
            to every patient's needs. Our dedicated surgical team works
            alongside specialist nurses and allied health professionals.
          </p>
        </div>
      </div>
    </div>
  );
}

// create the main component
export default function SurgeryDepartment() {
  const [activeProcId, setActiveProcId] = useState(null);

  const activeProc = procedures.find((p) => p.id === activeProcId);

  return (
    <div style={{ minHeight: "100vh", background: "#f7f8fc" }}>
      {activeProc ? (
        <ProcedurePage proc={activeProc} onBack={() => setActiveProcId(null)} />
      ) : (
        <DepartmentPage onSelect={(id) => setActiveProcId(id)} />
      )}
    </div>
  );
}
