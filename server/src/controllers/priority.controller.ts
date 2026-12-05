
import type {
    Request,
    Response,
    NextFunction,
  } from "express";

  import { generatePrioritySuggestions } from "../services/priority.service";

  export const suggestPriorities = async (
    req: Request,
    res: Response,
    next: NextFunction
  ) => {
    try {
      const result = await generatePrioritySuggestions(
        req.user!.userId
      );

      return res.status(200).json({
        success: true,
        message: "AI priority analysis completed",
        suggestions: result.suggestions,
      });

} catch (error) {
    if (
      error !== null &&
      typeof error === "object" &&
      "status" in error &&
      error.status === 503
    ) {
      return res.status(503).json({
        success: false,
        message:
          "Gemini is temporarily busy. Please try again in a few minutes.",
      });
    }

    console.error("Priority analysis failed:", error);
    next(error);
  }

  };
