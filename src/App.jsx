import React from "react";
import Header from "./pages/Header";
import Footer from "./pages/Footer";
import Body from "./pages/Body";
import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";

function App() {
  return (
    <div className="d-flex flex-column min-vh-100">
      <Header />

      <main className="flex-fill text-center pt-2 pb-2">
        <Body />
      </main>

      <Footer />
    </div>
  );
}

export default App;
