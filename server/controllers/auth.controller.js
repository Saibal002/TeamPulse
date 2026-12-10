
import { supabase } from "../config/supabase.js";
import { demoLoginSchema } from "../validators/auth.validator.js";

export const demoLogin = async (req, res, next) => {
  try {
    // 1. Check request body
    if (
      !req.body ||
      typeof req.body !== "object" ||
      Array.isArray(req.body)
    ) {
      return res.status(400).json({
        success: false,
        message: "Request body is missing or invalid",
        expected: {
          email: "manager@teampulse.demo",
        },
      });
    }

    // 2. Validate email
    const validation = demoLoginSchema.safeParse(req.body);

    if (!validation.success) {
      return res.status(400).json({
        success: false,
        message: "Invalid login details",
        errors: validation.error.flatten().fieldErrors,
        formErrors: validation.error.flatten().formErrors,
      });
    }

    const { email } = validation.data;

    // 3. Find employee
    const { data: employee, error } = await supabase
      .from("employees")
      .select("id, name, email, department, role")
      .eq("email", email)
      .maybeSingle();

    if (error) {
      console.error("Supabase login error:", error);

      const dbError = new Error("Unable to process login");
      dbError.statusCode = 503;

      throw dbError;
    }

    // 4. Check account existence
    if (!employee) {
      return res.status(404).json({
        success: false,
        message: "No demo account found with this email",
      });
    }

    // 5. Successful login
    return res.status(200).json({
      success: true,
      message: "Demo login successful",
      user: employee,
    });
  } catch (error) {
    next(error);
  }
};
