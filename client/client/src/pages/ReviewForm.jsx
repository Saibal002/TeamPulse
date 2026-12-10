
import { useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { createReview } from "../services/api";
import ManagerAIWidget from "../components/ManagerAIWidget";

function ReviewForm() {
  const { employeeId } = useParams();
  const location = useLocation();
  const navigate = useNavigate();

  const user = JSON.parse(sessionStorage.getItem("teampulse_user"));
  const employee = location.state?.employee;

  const currentMonth = new Date().toISOString().slice(0, 7);

  const [reviewMonth, setReviewMonth] = useState(currentMonth);
  const [outputQuality, setOutputQuality] = useState(3);
  const [attendance, setAttendance] = useState(3);
  const [teamwork, setTeamwork] = useState(3);
  const [comment, setComment] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();

    setLoading(true);
    setError("");
    setSuccess("");

    try {
      await createReview(user.id, {
        employeeId,
        reviewMonth: `${reviewMonth}-01`,
        outputQuality,
        attendance,
        teamwork,
        comment,
      });

      setSuccess("Monthly performance review submitted successfully!");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="dashboard-page">
      <ManagerAIWidget />
      <header className="dashboard-header">
        <h1>TeamPulse</h1>
        <span>Manager Workspace</span>
      </header>

      <section className="review-page-content">
        <button
          type="button"
          className="back-button"
          onClick={() => navigate("/manager")}
        >
          ← Back to Employees
        </button>

        <div className="review-heading">
          <p className="welcome-label">MONTHLY PERFORMANCE</p>
          <h2>Employee Review</h2>
          <p>
            Reviewing: <strong>{employee?.name || "Selected employee"}</strong>
          </p>
          <small>Employee ID: {employeeId}</small>
        </div>

        <form className="review-form" onSubmit={handleSubmit}>
          <div className="form-field">
            <label htmlFor="reviewMonth">Review Month</label>
            <input
              id="reviewMonth"
              type="month"
              value={reviewMonth}
              onChange={(event) => setReviewMonth(event.target.value)}
              required
            />
          </div>

          <div className="score-field">
            <label htmlFor="outputQuality">
              Output Quality
              <strong>{outputQuality}/5</strong>
            </label>
            <input
              id="outputQuality"
              type="range"
              min="1"
              max="5"
              step="1"
              value={outputQuality}
              onChange={(event) =>
                setOutputQuality(Number(event.target.value))
              }
            />
          </div>

          <div className="score-field">
            <label htmlFor="attendance">
              Attendance
              <strong>{attendance}/5</strong>
            </label>
            <input
              id="attendance"
              type="range"
              min="1"
              max="5"
              step="1"
              value={attendance}
              onChange={(event) =>
                setAttendance(Number(event.target.value))
              }
            />
          </div>

          <div className="score-field">
            <label htmlFor="teamwork">
              Teamwork
              <strong>{teamwork}/5</strong>
            </label>
            <input
              id="teamwork"
              type="range"
              min="1"
              max="5"
              step="1"
              value={teamwork}
              onChange={(event) =>
                setTeamwork(Number(event.target.value))
              }
            />
          </div>

          <div className="form-field">
            <label htmlFor="comment">Manager Feedback</label>
            <textarea
              id="comment"
              rows="5"
              minLength="5"
              maxLength="2000"
              placeholder="Write your feedback about this employee..."
              value={comment}
              onChange={(event) => setComment(event.target.value)}
              required
            />
            <small>Minimum 5 characters, maximum 2000.</small>
          </div>

          {error && <p className="error-message">{error}</p>}
          {success && <p className="success-message">{success}</p>}

          <button
            className="submit-review-button"
            type="submit"
            disabled={loading}
          >
            {loading ? "Submitting..." : "Submit Monthly Review"}
          </button>
        </form>
      </section>
    </main>
  );
}

export default ReviewForm;
