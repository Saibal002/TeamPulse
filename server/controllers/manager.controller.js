
import { supabase } from "../config/supabase.js";

export const getEmployees = async (req, res, next) => {
  try {
    const { data: employees, error } = await supabase
      .from("employees")
      .select("id, name, email, department, role")
      .eq("role", "employee")
      .order("name", { ascending: true });

    if (error) {
      console.error("Employee retrieval error:", error);

      const dbError = new Error("Unable to retrieve employees");
      dbError.statusCode = 503;

      throw dbError;
    }

    return res.status(200).json({
      success: true,
      count: employees.length,
      employees,
    });
  } catch (error) {
    next(error);
  }
};
