
import { supabase } from "../config/supabase.js";

export const checkDatabaseConnection = async () => {
  const { count, error } = await supabase
    .from("employees")
    .select("id", {
      count: "exact",
      head: true,
    });

  if (error) {
    console.error("Supabase query failed:", error);

    const dbError = new Error("Database connection failed");
    dbError.statusCode = 503;

    throw dbError;
  }

  return {
    connected: true,
    employeeCount: count,
  };
};
