import React from "react";
import subjectsData from "../data/subjects.json";
import "../css/Subject.css";

function Subject() {
  return (
    <section className="subject-section py-5">
      <div className="container text-center">
        <h2 className="fw-bold mb-4 text-warning">
          WHAT IS THE COURSE PROGRAM?
        </h2>

        <div className="row justify-content-center g-4">
          {subjectsData.map((item) => (
            <div key={item.id} className="col-md-4 col-sm-6">
              <div className="subject-card h-100">
                <img
                  src={`/${item.image}`}
                  alt={item.subject}
                  className="subject-image"
                />
                <div className="subject-body">
                  <h5>{item.subject}</h5>
                  <p>{item.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Subject;
