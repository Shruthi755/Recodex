import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertQuizResultSchema } from "@shared/schema";
import { saveQuizResultToSheet, initializeSheetHeaders } from "./google-sheets";

// Environment variable for Google Sheets ID
const SPREADSHEET_ID = process.env.GOOGLE_SPREADSHEET_ID || "";

export async function registerRoutes(app: Express): Promise<Server> {
  
  // Submit quiz results
  app.post("/api/quiz/submit", async (req, res) => {
    try {
      const validation = insertQuizResultSchema.safeParse(req.body);
      
      if (!validation.success) {
        return res.status(400).json({ 
          error: "Validation failed", 
          details: validation.error.errors 
        });
      }

      const result = validation.data;
      
      // Save to in-memory storage
      await storage.saveQuizResult(result);

      // Save to Google Sheets if spreadsheet ID is configured
      if (SPREADSHEET_ID) {
        try {
          // Initialize headers if needed (only happens once)
          await initializeSheetHeaders(SPREADSHEET_ID);
          
          // Save the result
          await saveQuizResultToSheet(result, SPREADSHEET_ID);
          
          console.log(`✅ Quiz result saved to Google Sheets for ${result.name}`);
        } catch (sheetError) {
          console.error("Error saving to Google Sheets:", sheetError);
          // Don't fail the request if Google Sheets fails
          // The data is still saved in memory
        }
      } else {
        console.warn("⚠️ GOOGLE_SPREADSHEET_ID not configured. Results not saved to Google Sheets.");
      }

      res.json({ 
        success: true, 
        message: "Quiz result submitted successfully",
        result 
      });
      
    } catch (error) {
      console.error("Error submitting quiz result:", error);
      res.status(500).json({ 
        error: "Failed to submit quiz result",
        message: error instanceof Error ? error.message : "Unknown error"
      });
    }
  });

  // Health check endpoint
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", timestamp: new Date().toISOString() });
  });

  const httpServer = createServer(app);
  return httpServer;
}
