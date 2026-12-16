import React from "react";


export default function ErrorPage() {
  return (
    <div
      className="d-flex flex-column justify-content-center align-items-center text-center"
      style={{
        height: "100vh",
        background: "linear-gradient(135deg, #eef3ff, #ffffff)",
        padding: "24px"
      }}
    >
     
      <div
        style={{
          fontSize: "96px",
          lineHeight: 1,
          filter: "drop-shadow(0 8px 24px rgba(13,110,253,.25))",
          animation: "pop 1.6s ease-in-out infinite"
        }}
        aria-hidden="true"
      >
        ⚡
      </div>

      
      <h1 className="mt-3 fw-bold" style={{ animation: "fadeIn .8s ease" }}>
        Oops! Page Not Found
      </h1>

      <p
        className="text-secondary mb-4"
        style={{ maxWidth: 520, animation: "fadeIn 1s ease" }}
      >
        Looks like you took a wrong turn. The page you’re looking for doesn’t exist,
        moved, or the link is broken.
      </p>

      
      <div className="d-flex gap-2" style={{ animation: "fadeIn 1.2s ease" }}>
       
        <a className="btn btn-primary btn-lg" href="/">
          ← Back to Home
        </a>

        

        <button
          className="btn btn-outline-secondary btn-lg"
          type="button"
          onClick={() => window.location.reload()}
        >
          Try Again
        </button>
      </div>

      
      <style>
        {`
          @keyframes pop {
            0% { transform: translateY(0) scale(1); }
            50% { transform: translateY(-10px) scale(1.08); }
            100% { transform: translateY(0) scale(1); }
          }

          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(8px); }
            to   { opacity: 1; transform: translateY(0); }
          }
        `}
      </style>
    </div>
  );
}
