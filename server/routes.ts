import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { z } from "zod";
import nodemailer from "nodemailer";

// Contact form validation schema
const contactSchema = z.object({
  name: z.string().min(2, "El nombre debe tener al menos 2 caracteres"),
  email: z.string().email("Email inválido"),
  phone: z.string().min(7, "Teléfono inválido"),
  message: z.string().min(10, "El mensaje debe tener al menos 10 caracteres"),
});

export async function registerRoutes(app: Express): Promise<Server> {
  // Contact form endpoint
  app.post("/api/contact", async (req, res) => {
    try {
      // Validate request body
      const validatedData = contactSchema.parse(req.body);

      // Create nodemailer transporter
      // Note: In production, use environment variables for email configuration
      const transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST || "smtp.gmail.com",
        port: parseInt(process.env.SMTP_PORT || "587"),
        secure: false,
        auth: {
          user: process.env.SMTP_USER || "demo@casamando.com",
          pass: process.env.SMTP_PASS || "demo-password",
        },
      });

      // Email content
      const mailOptions = {
        from: `"Casa Mando Importaciones" <${process.env.SMTP_USER || "demo@casamando.com"}>`,
        to: process.env.CONTACT_EMAIL || "ventas@casamando.com",
        replyTo: validatedData.email,
        subject: `Nuevo contacto de ${validatedData.name}`,
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
            <h2 style="color: #0EA5E9;">Nuevo Mensaje de Contacto</h2>
            <div style="background: #f8fafc; padding: 20px; border-radius: 8px; margin: 20px 0;">
              <p><strong>Nombre:</strong> ${validatedData.name}</p>
              <p><strong>Email:</strong> ${validatedData.email}</p>
              <p><strong>Teléfono:</strong> ${validatedData.phone}</p>
              <p><strong>Mensaje:</strong></p>
              <p style="background: white; padding: 15px; border-left: 4px solid #0EA5E9;">
                ${validatedData.message}
              </p>
            </div>
            <p style="color: #64748b; font-size: 14px;">
              Este mensaje fue enviado desde el formulario de contacto de Casa Mando Importaciones.
            </p>
          </div>
        `,
      };

      // In development mode, log instead of sending
      if (process.env.NODE_ENV === "development" || !process.env.SMTP_USER) {
        console.log("📧 Email simulado (desarrollo):");
        console.log("De:", validatedData.email);
        console.log("Nombre:", validatedData.name);
        console.log("Teléfono:", validatedData.phone);
        console.log("Mensaje:", validatedData.message);
        
        res.json({ 
          success: true, 
          message: "Mensaje recibido correctamente (modo desarrollo)" 
        });
      } else {
        // Send email in production
        await transporter.sendMail(mailOptions);
        res.json({ 
          success: true, 
          message: "Mensaje enviado correctamente" 
        });
      }

    } catch (error) {
      console.error("Error en contacto:", error);
      
      if (error instanceof z.ZodError) {
        res.status(400).json({ 
          success: false, 
          message: "Datos de formulario inválidos",
          errors: error.errors 
        });
      } else {
        res.status(500).json({ 
          success: false, 
          message: "Error al procesar el mensaje" 
        });
      }
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
