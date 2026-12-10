
import { supabase } from "../config/supabase.js";
import { createReviewSchema } from "../validators/review.validator.js";

// MANAGER: Create a monthly employee review
export const createReview = async (req, res, next) => {
  try {
    const validation = createReviewSchema.safeParse(req.body);

    if (!validation.success) {
      return res.status(400).json({
        success: false,
        message: "Invalid review details",
        errors: validation.error.flatten().fieldErrors,
      });
    }

    const {
      employeeId,
      reviewMonth,
      outputQuality,
      attendance,
      teamwork,
      comment,
    } = validation.data;

    // Verify that the target exists and is an employee
    const { data: employee, error: employeeError } = await supabase
      .from("employees")
      .select("id, role")
      .eq("id", employeeId)
      .maybeSingle();

    if (employeeError) {
      throw employeeError;
    }

    if (!employee) {
      return res.status(404).json({
        success: false,
        message: "Employee not found",
      });
    }

    if (employee.role !== "employee") {
      return res.status(400).json({
        success: false,
        message: "Reviews can only be submitted for employees",
      });
    }

    // Insert review
    const { data: review, error } = await supabase
      .from("monthly_reviews")
      .insert({
        employee_id: employeeId,
        manager_id: req.user.id,
        review_month: reviewMonth,
        output_quality: outputQuality,
        attendance,
        teamwork,
        comment,
      })
      .select("*")
      .single();

    if (error) {
      // Unique constraint: one review per employee per month
      if (error.code === "23505") {
        return res.status(409).json({
          success: false,
          message: "A review already exists for this employee and month",
        });
      }

      console.error("Review creation error:", error);

      const dbError = new Error("Unable to create review");
      dbError.statusCode = 503;

      throw dbError;
    }

    return res.status(201).json({
      success: true,
      message: "Monthly review submitted successfully",
      review,
    });
  } catch (error) {
    next(error);
  }
};


// EMPLOYEE / MANAGER: Retrieve employee review history
export const getEmployeeReviews = async (req, res, next) => {
  try {
    const { employeeId } = req.params;

    if (req.user.role === "employee" && req.user.id !== employeeId) {
      return res.status(403).json({
        success: false,
        message: "You can only access your own review history",
      });
    }

    const { data: reviews, error } = await supabase
      .from("monthly_reviews")
      .select(`
        id,
        review_month,
        output_quality,
        attendance,
        teamwork,
        comment,
        created_at,
        manager:employees!monthly_reviews_manager_id_fkey (
          id,
          name
        )
      `)
      .eq("employee_id", employeeId)
      .order("review_month", { ascending: false });

    if (error) {
      console.error("Review history error:", error);

      const dbError = new Error("Unable to retrieve review history");
      dbError.statusCode = 503;

      throw dbError;
    }

    return res.status(200).json({
      success: true,
      count: reviews.length,
      reviews,
    });
  } catch (error) {
    next(error);
  }
};


// MANAGER: Retrieve all reviews
export const getAllReviews = async (req, res, next) => {
  try {
    const { data: reviews, error } = await supabase
      .from("monthly_reviews")
      .select(`
        *,
        employee:employees!monthly_reviews_employee_id_fkey (
          id,
          name,
          email,
          department
        ),
        manager:employees!monthly_reviews_manager_id_fkey (
          id,
          name
        )
      `)
      .order("review_month", { ascending: false });

    if (error) {
      console.error("All reviews retrieval error:", error);

      const dbError = new Error("Unable to retrieve reviews");
      dbError.statusCode = 503;

      throw dbError;
    }

    return res.status(200).json({
      success: true,
      count: reviews.length,
      reviews,
    });
  } catch (error) {
    next(error);
  }
};
