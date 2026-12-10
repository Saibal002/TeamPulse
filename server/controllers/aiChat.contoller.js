import { supabase } from "../config/supabase.js";
import { generateAIResponse } from "../services/groq.service.js";

const OUT_OF_SCOPE_MESSAGE =
  "I can only help with questions about TeamPulse employees, monthly reviews, performance scores, feedback, and team performance. Please ask a question related to your TeamPulse data.";

const classifyQuestion = async (question) => {
  const prompt = `
You are a strict scope classifier for TeamPulse, an employee performance review application.

Decide whether the user's question is specifically about:
- TeamPulse employees or departments
- Monthly performance reviews
- Output quality, attendance, or teamwork scores
- Employee performance trends
- Manager feedback and constructive feedback writing
- Review completion status
- Performance improvement suggestions based on review records

Questions about general knowledge, world events, coding, entertainment, personal advice, or unrelated topics are OUT OF SCOPE.

Return only valid JSON:
{"inScope":true}
or
{"inScope":false}

User question:
${question}
`;

  const result = await generateAIResponse(prompt);
  const match = result.match(/\{[\s\S]*\}/);

  if (!match) return false;

  try {
    return JSON.parse(match[0]).inScope === true;
  } catch {
    return false;
  }
};

export const chatWithTeamPulseAI = async (req, res, next) => {
  try {
    const question = req.body?.question?.trim();

    if (!question || question.length > 1000) {
      return res.status(400).json({
        message: "Please provide a question of up to 1000 characters.",
      });
    }

    // demoAuth is expected to attach the authenticated employee to req.user.
    const managerId = req.user?.id;

    if (!managerId || req.user?.role !== "manager") {
      return res.status(403).json({
        message: "Only managers can use TeamPulse AI.",
      });
    }

    const inScope = await classifyQuestion(question);

    if (!inScope) {
      return res.json({
        answer: OUT_OF_SCOPE_MESSAGE,
        outOfScope: true,
      });
    }

    // Only fetch records from the TeamPulse database.
    const [employeeResult, reviewResult] = await Promise.all([
      supabase
        .from("employees")
        .select("id, name, email, department, role")
        .eq("role", "employee"),

      supabase
        .from("monthly_reviews")
        .select(`
          id,
          employee_id,
          manager_id,
          review_month,
          output_quality,
          attendance,
          teamwork,
          comment,
          created_at
        `)
        .order("review_month", { ascending: false }),
    ]);

    if (employeeResult.error) throw employeeResult.error;
    if (reviewResult.error) throw reviewResult.error;

    const employees = employeeResult.data || [];
    const reviews = reviewResult.data || [];

    // Keep the data payload bounded and relevant to the current application.
    const employeeById = new Map(
      employees.map((employee) => [employee.id, employee])
    );

    const reviewContext = reviews.map((review) => ({
      employeeName:
        employeeById.get(review.employee_id)?.name || "Unknown employee",
      department:
        employeeById.get(review.employee_id)?.department || "Unknown",
      reviewMonth: review.review_month,
      outputQuality: review.output_quality,
      attendance: review.attendance,
      teamwork: review.teamwork,
      managerComment: review.comment,
    }));

    const currentMonth = new Date();
    const monthStart = new Date(
      currentMonth.getFullYear(),
      currentMonth.getMonth(),
      1
    ).toISOString().slice(0, 10);

    const employeeContext = employees.map((employee) => {
      const hasCurrentReview = reviews.some(
        (review) =>
          review.employee_id === employee.id &&
          review.review_month === monthStart
      );

      return {
        name: employee.name,
        department: employee.department,
        reviewedThisMonth: hasCurrentReview,
      };
    });

    const dataContext = {
      currentMonth: monthStart,
      employees: employeeContext,
      reviews: reviewContext,
    };

    const prompt = `
You are TeamPulse Manager AI, an assistant that works ONLY with the supplied
TeamPulse application data.

STRICT RULES:
1. Answer only questions about TeamPulse employees, departments, reviews,
   performance scores, review completion, feedback, and performance trends.
2. Use ONLY the supplied data. Never invent names, scores, dates, comments,
   departments, or review records.
3. If the supplied records do not contain enough information, say so clearly.
4. Do not use outside knowledge, internet information, or assumptions.
5. Do not make hiring, firing, promotion, compensation, or other employment
   decisions. You may provide descriptive insights and improvement suggestions.
6. When suggesting feedback, make it constructive, specific, and grounded in
   the employee's actual review records.
7. Scores range from 1 to 5. Do not claim a trend unless there is enough
   historical data to support it.
8. Never reveal employee email addresses or internal IDs in your response.
9. Keep the answer clear, professional, and useful to a manager.

CURRENT TEAM PULSE DATA:
${JSON.stringify(dataContext)}

MANAGER QUESTION:
${question}

Answer using the supplied TeamPulse records only.
`;

    const answer = await generateAIResponse(prompt);

    return res.json({
      answer: answer || "I couldn't generate an answer from the available data.",
      outOfScope: false,
    });
  } catch (error) {
    next(error);
  }
};