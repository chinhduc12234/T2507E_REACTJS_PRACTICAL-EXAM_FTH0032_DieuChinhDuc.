import React from "react";
import objectsData from "../data/objects.json";
import "../css/Object.css";

function Object() {
  return (
    <section className="object-section py-5">
      <div className="container">
        <h2 className="fw-bold mb-4 text-warning">
          SHOULD WHO LEARN PROGRAMING 
          <br />
          IN FPT APTECH?</h2>
        <div className="row justify-content-center">
          {objectsData.map((obj) => (
            <div key={obj.id} className="col-md-4 col-sm-6 mb-4">
              <div className="object-card shadow-sm h-100">
                <img
                  src={`/${obj.image}`}
                  alt={obj.title}
                  className="object-img img-fluid"
                />
                <div className="object-body p-3">
                  <h5 className="object-title">{obj.title}</h5>
                  <p className="object-desc">{obj.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Object;
