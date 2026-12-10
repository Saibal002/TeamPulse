
const API_BASE_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000/api";

export const demoLogin = async (email) => {
  const response = await fetch(`${API_BASE_URL}/auth/demo-login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email }),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Login failed");
  }

  return data;
};

export const getEmployees = async (userId) => {
  const response = await fetch(`${API_BASE_URL}/manager/employees`, {
    method: "GET",
    headers: {
      "x-demo-user-id": userId,
    },
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Unable to fetch employees");
  }

  return data;
};

export const createReview = async (userId, reviewData) => {
  const response = await fetch(`${API_BASE_URL}/reviews`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-demo-user-id": userId,
    },
    body: JSON.stringify(reviewData),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Unable to submit review");
  }

  return data;
};

export const getEmployeeReviews = async (userId, employeeId) => {
  const response = await fetch(
    `${API_BASE_URL}/reviews/employee/${employeeId}`,
    {
      method: "GET",
      headers: {
        "x-demo-user-id": userId,
      },
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Unable to fetch performance history");
  }

  return data;
};

export const analyzeEmployeePerformance = async (userId, employeeId) => {
  const response = await fetch(
    `${API_BASE_URL}/ai/analyze/${employeeId}`,
    {
      method: "GET",
      headers: {
        "x-demo-user-id": userId,
      },
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "AI analysis failed");
  }

  return data;
};

export const sendManagerAIMessage = async (userId, question) => {
  const response = await fetch(`${API_BASE_URL}/ai/ai-chat`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-demo-user-id": userId,
    },
    body: JSON.stringify({ question }),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "TeamPulse AI request failed");
  }

  return data;
};