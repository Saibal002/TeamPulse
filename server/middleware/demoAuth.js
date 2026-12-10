
import { supabase } from "../config/supabase.js";

export const demoAuth = async (req, res, next) => {
  try {
    const employeeId = req.headers["x-demo-user-id"];

    if (!employeeId) {
      return res.status(401).json({
        success: false,
        message: "Demo user identity is required",
      });
    }

    const { data: user, error } = await supabase
      .from("employees")
      .select("id, name, email, department, role")
      .eq("id", employeeId)
      .maybeSingle();

    if (error) {
      console.error("Demo authentication error:", error);

      const dbError = new Error("Unable to verify demo user");
      dbError.statusCode = 503;

      throw dbError;
    }

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Invalid demo user identity",
      });
    }

    req.user = user;

    next();
  } catch (error) {
    next(error);
  }
};
