
import swaggerJSDoc from "swagger-jsdoc";

const options = {
  definition: {
    openapi: "3.0.0",

    info: {
      title: "Personal Finance Tracker API",
      version: "1.0.0",
      description: `
        A RESTful API for managing personal finances.

        Features:
        - User Authentication (Register & Login)
        - JWT Authorization
        - Income and Expense Management
        - Monthly Financial Reports
        - Custom Categories
        - Profile Picture Upload
        - Admin Dashboard
      `,
      contact: {
        name: "API Support",
      },
    },

    servers: [
      {
        url: "https://finance-tracker-vbyn.onrender.com",
        description: "Production Server",
      },
      {
        url: "http://localhost:5000",
        description: "Development Server",
      },
    ],

    tags: [
      {
        name: "Authentication",
        description: "Register, login and manage user profiles",
      },
      {
        name: "Transactions",
        description: "Manage income and expenses",
      },
      {
        name: "Categories",
        description: "Manage predefined and custom categories",
      },
      {
        name: "Upload",
        description: "Upload user profile pictures",
      },
      {
        name: "Admin",
        description: "Administrative dashboard operations",
      },
    ],

    components: {
      securitySchemes: {
        bearerAuth: {
          type: "http",
          scheme: "bearer",
          bearerFormat: "JWT",
          description: "Enter your JWT token",
        },
      },
    },
  },

  apis: ["./routes/*.js"],
};

const swaggerSpec = swaggerJSDoc(options);

export default swaggerSpec;
