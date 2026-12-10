
import { useEffect, useState } from "react";
import { getEmployeeReviews } from "../services/api";

function EmployeeDashboard() {
  const user = JSON.parse(sessionStorage.getItem("teampulse_user"));

  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchReviews = async () => {
      try {
        const result = await getEmployeeReviews(user.id, user.id);
        setReviews(result.reviews || []);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchReviews();
  }, [user.id]);

  const formatMonth = (date) =>
    new Date(`${date}T00:00:00`).toLocaleDateString("en-IN", {
      month: "long",
      year: "numeric",
    });

  return (
    <main className="dashboard-page">
      <header className="dashboard-header">
        <h1>TeamPulse</h1>
        <span>Employee Workspace</span>
      </header>

      <section className="dashboard-content">
        <p className="welcome-label">EMPLOYEE DASHBOARD</p>
        <h2>Welcome, {user.name}!</h2>
        <p>Track your performance and manager feedback.</p>

        <div className="performance-section">
          <h3>My Performance History</h3>
          <p className="performance-subtitle">
            Your monthly reviews and feedback.
          </p>

          {loading && <p>Loading your reviews...</p>}

          {error && <p className="error-message">{error}</p>}

          {!loading && !error && reviews.length === 0 && (
            <div className="empty-reviews">
              <h4>No reviews yet</h4>
              <p>Your monthly performance reviews will appear here.</p>
            </div>
          )}

          {!loading && !error && reviews.map((review) => (
            <article className="performance-card" key={review.id}>
              <div className="performance-card-header">
                <h4>{formatMonth(review.review_month)}</h4>
                <span>
                  Manager: {review.manager?.name || "Manager"}
                </span>
              </div>

              <div className="performance-scores">
                <div>
                  <span>Output Quality</span>
                  <strong>{review.output_quality}/5</strong>
                </div>

                <div>
                  <span>Attendance</span>
                  <strong>{review.attendance}/5</strong>
                </div>

                <div>
                  <span>Teamwork</span>
                  <strong>{review.teamwork}/5</strong>
                </div>
              </div>

              <div className="manager-feedback">
                <h5>Manager Feedback</h5>
                <p>{review.comment}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}

export default EmployeeDashboard;
