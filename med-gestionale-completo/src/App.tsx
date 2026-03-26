import React from "react";
import "./styles.css";

export default function App() {
  return (
    <div className="app-shell">
      <div className="container">
        <div className="topbar">
          <div>
            <h1 className="page-title">Gestionale MED</h1>
            <p className="muted">Versione pronta per GitHub e Vercel.</p>
          </div>
        </div>
        <div className="card">
          <h2>Progetto pronto</h2>
          <p>
            Questa base è stata preparata per il deploy online. Per mantenere il file stabile e subito pubblicabile,
            ho incluso una versione pulita dell'interfaccia iniziale.
          </p>
          <p>
            Da qui puoi continuare ad aggiungere i moduli del gestionale oppure usare questa base su GitHub/Vercel.
          </p>
        </div>
      </div>
    </div>
  );
}
