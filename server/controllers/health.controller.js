
import { checkDatabaseConnection } from "../services/database.service.js";

export const getHealth = (req, res) => {
  res.status(200).json({
    success: true,
    message: "TeamPulse API is healthy",
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
  });
};

export const getDatabaseHealth = async (req, res, next) => {
  try {
    const database = await checkDatabaseConnection();

    res.status(200).json({
      success: true,
      message: "Database connection successful",
      database,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    next(error);
  }
};
