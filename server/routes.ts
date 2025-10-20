import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertContactInquirySchema } from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  // Contact inquiry route
  app.post("/api/contact", async (req, res) => {
    try {
      console.log("Received contact form submission:", req.body);
      const validatedData = insertContactInquirySchema.parse(req.body);
      console.log("Validation passed, creating inquiry in database...");
      const inquiry = await storage.createContactInquiry(validatedData);
      
      // In a real application, you would send an email here using Nodemailer
      // For now, we'll just log the inquiry
      console.log("New contact inquiry received and saved:", inquiry);
      
      res.json({ success: true, message: "Thank you for your inquiry! We'll contact you soon." });
    } catch (error) {
      if (error instanceof z.ZodError) {
        console.error("Validation error:", error.errors);
        res.status(400).json({ 
          success: false, 
          message: "Please check your form data", 
          errors: error.errors 
        });
      } else {
        console.error("Error creating contact inquiry:", error);
        res.status(500).json({ 
          success: false, 
          message: "Something went wrong. Please try again later." 
        });
      }
    }
  });

  // Get all inquiries (for admin purposes)
  app.get("/api/contact", async (req, res) => {
    try {
      const inquiries = await storage.getContactInquiries();
      res.json(inquiries);
    } catch (error) {
      console.error("Error fetching contact inquiries:", error);
      res.status(500).json({ 
        success: false, 
        message: "Failed to fetch inquiries" 
      });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
