import React, { useEffect, useState } from "react";
import api from "../api/axiosConfig";
import "../styles/Dashboard.css";

const DashboardSummary = () => {
  const [intake, setIntake] = useState(null);
  const [expenditure, setExpenditure] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const intakeRes = await api.get("/dashboard/sum");
        const expenditureRes = await api.get("/dashboard/expenditure");
        setIntake(intakeRes.data);
        setExpenditure(expenditureRes.data);
      } catch (err) {
        console.error("Failed to fetch dashboard data:", err);
      }
    };
    fetchData();
  }, []);

  if (!intake || !expenditure) return <p>Loading...</p>;

  const macros = ["protein", "carbohydrates", "fat", "sugar", "saturatedFat"];

  const getRatio = (consumed, required) => Math.min(consumed / required, 1);

  const isOver = (consumed, required) => consumed > required;

  return (

    <div className="dashboard-container">
      <div className="dashboard-header">
        <h1>Daily nutriment stats</h1>
      </div>
      {/* Calories */}
      <section className="calories-section">
        <h2 className="section-title">Calories</h2>
        <div className={`calories-value ${isOver(intake.calories, expenditure.calories) ? "over" : ""}`}>
          {intake.calories.toFixed(0)} / {expenditure.calories.toFixed(0)} kcal
        </div>
        <div className="progress-bar">
          <div
            className={`progress-fill ${isOver(intake.calories, expenditure.calories) ? "over" : "ok"}`}
            style={{ width: `${getRatio(intake.calories, expenditure.calories) * 100}%` }}
          />
        </div>
      </section>

      {/* Nutriments */}
      <section className="macros-section">
        {macros.map((key) => {
          const consumed = intake[key];
          const required = expenditure[key];
          const ratio = getRatio(consumed, required);
          const over = isOver(consumed, required);

          return (
            <div key={key} className="macro-card">
              <h3 className="macro-title">{key.charAt(0).toUpperCase() + key.slice(1)}</h3>
              <div className={`macro-value ${over ? "over" : ""}`}>
                {consumed.toFixed(1)} / {required.toFixed(1)} g
              </div>
              <div className="progress-bar small">
                <div
                  className={`progress-fill ${over ? "over" : "ok"}`}
                  style={{ width: `${ratio * 100}%` }}
                />
              </div>
            </div>
          );
        })}
      </section>
    </div>
  );
};

export default DashboardSummary;