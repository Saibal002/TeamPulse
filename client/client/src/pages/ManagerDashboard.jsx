
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  getEmployees,
  analyzeEmployeePerformance,
} from "../services/api";
import ManagerAIWidget from "../components/ManagerAIWidget";

function ManagerDashboard() {
  const user = JSON.parse(sessionStorage.getItem("teampulse_user"));
  const navigate = useNavigate();

  const [employees, setEmployees] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [aiResult, setAiResult] = useState(null);
  const [aiLoadingId, setAiLoadingId] = useState(null);
  const [aiError, setAiError] = useState("");

  useEffect(() => {
    const fetchEmployees = async () => {
      try {
        const result = await getEmployees(user.id);
        setEmployees(result.employees || []);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchEmployees();
  }, [user.id]);

  const filteredEmployees = employees.filter((employee) =>
    `${employee.name} ${employee.department}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

 const handleAIAnalysis = async (employeeId) => {
  setAiLoadingId(employeeId);
  setAiError("");
  setAiResult(null);

  try {
    const result = await analyzeEmployeePerformance(
      user.id,
      employeeId
    );

    setAiResult(result);
  } catch (err) {
    setAiError(err.message);
  } finally {
    setAiLoadingId(null);
  }
};

  return (
    <main className="dashboard-page">
      <ManagerAIWidget />
      <header className="dashboard-header">
        <h1>TeamPulse</h1>
        <span>Manager Workspace</span>
      </header>

      <section className="dashboard-content">
        <p className="welcome-label">MANAGER DASHBOARD</p>
        <h2>Welcome, {user.name}!</h2>
        <p>Manage your team and monitor monthly performance.</p>

        <div className="employee-section">
          <div className="employee-section-heading">
            <div>
              <h3>Your Employees</h3>
              <p>{employees.length} employees in your organization</p>
            </div>
          </div>

          <input
            className="employee-search"
            type="text"
            placeholder="Search by name or department..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />

          {loading && <p>Loading employees...</p>}

          {error && <p className="error-message">{error}</p>}

          {!loading && !error && (
            <div className="employee-list">
              {filteredEmployees.length === 0 ? (
                <p>No employees found.</p>
              ) : (
                filteredEmployees.map((employee) => (
                  <div className="employee-card" key={employee.id}>
                    <div className="employee-avatar">
                      {employee.name.charAt(0).toUpperCase()}
                    </div>

                    <div className="employee-details">
                      <h4>{employee.name}</h4>
                      <p>{employee.department}</p>
                    </div>

                    <button
                      className="review-button"
                      onClick={() =>
                        navigate(`/manager/reviews/${employee.id}`, {
                          state: { employee },
                        })
                      }
                    >
                      Review
                    </button>

                    <button
  className="ai-button"
  onClick={() => handleAIAnalysis(employee.id)}
  disabled={aiLoadingId !== null}
>
  {aiLoadingId === employee.id
    ? "Analyzing..."
    : "AI Analysis"}
</button>
                  </div>
                ))
              )}
            </div>
          )}

          {aiError && (
            <p className="error-message">{aiError}</p>
          )}

          {aiResult && (
            <section className="ai-report">
              <div className="ai-report-header">
                <div>
                  <p className="welcome-label">
                    TEAMPULSE AI ANALYST
                  </p>
                  <h3>{aiResult.employee.name}</h3>
                  <p>
                    {aiResult.reviewsAnalyzed} review(s) analyzed
                  </p>
                </div>

                <button
                  className="close-ai-button"
                  onClick={() => setAiResult(null)}
                >
                  Close
                </button>
              </div>

              <div className="ai-summary">
                <h4>Performance Summary</h4>
                <p>{aiResult.analysis.summary}</p>
              </div>

              <div className="ai-trend">
                <h4>Performance Trend</h4>
                <span>
                  {aiResult.analysis.trend.replaceAll("_", " ")}
                </span>
              </div>

              <div className="ai-report-grid">
                <div>
                  <h4>Strengths</h4>
                  <ul>
                    {aiResult.analysis.strengths.map((item, index) => (
                      <li key={index}>{item}</li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4>Areas for Improvement</h4>
                  <ul>
                    {aiResult.analysis.areasForImprovement.map(
                      (item, index) => (
                        <li key={index}>{item}</li>
                      )
                    )}
                  </ul>
                </div>

                <div>
                  <h4>Recommendations</h4>
                  <ul>
                    {aiResult.analysis.recommendations.map(
                      (item, index) => (
                        <li key={index}>{item}</li>
                      )
                    )}
                  </ul>
                </div>

                <div>
                  <h4>Consistency Flags</h4>

                  {aiResult.analysis.consistencyFlags.length === 0 ? (
                    <p>No inconsistencies identified.</p>
                  ) : (
                    <ul>
                      {aiResult.analysis.consistencyFlags.map(
                        (item, index) => (
                          <li key={index}>{item}</li>
                        )
                      )}
                    </ul>
                  )}
                </div>
              </div>

              <p className="ai-disclaimer">
                {aiResult.analysis.disclaimer}
              </p>
            </section>
          )}
        </div>
      </section>
    </main>
  );
}

export default ManagerDashboard;
