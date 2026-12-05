import { Hono } from "hono";
import type { AppEnv } from "../types";
import type { ApplicationStatus } from "../types/application";
import { adminAuth } from "../middleware/auth";
import { updateApplicationStatusSchema } from "../schemas/applicationSchema";
import {
  getAllApplications,
  getAdminApplicationById,
  updateApplicationStatus,
} from "../services/applicationService";
import {
  sendApplicationStatusWebhook,
} from "../services/webhookService";
import { z } from "zod";
import {
  DocumentAccessError,
  requestSupportingDocumentAccess,
} from "../services/documentAccessService";

const admin = new Hono<AppEnv>();

const DOCUMENT_ACCESS_RETRY_SECONDS = 60;

// Prevent caching of document access responses
admin.use(
    "/applications/:id/documents/:documentId/access",
    async (c, next) => {
      c.header("Cache-Control", "no-store");
      await next();
      c.header("Cache-Control", "no-store");
    }
);

admin.use("/applications/*", adminAuth);
admin.use("/applications", adminAuth);

// Allowed status transitions
const allowedTransitions: Record<
    ApplicationStatus,
    ApplicationStatus[]
> = {
  submitted: ["under_review"],
  under_review: ["approved", "rejected"],
  approved: [],
  rejected: [],
};

// Retrieve all applications
admin.get("/applications", async (c) => {
  try {
    const applications = await getAllApplications(
        c.env.str_mock_db
    );

    return c.json({
      success: true,
      data: applications,
    });
  } catch (error) {
    console.error("Failed to retrieve applications:", error);

    return c.json(
        {
          success: false,
          message: "Failed to retrieve applications",
        },
        500
    );
  }
});

// Update application status
admin.patch("/applications/:id/status", async (c) => {
  const applicationId = c.req.param("id");

  let body: unknown;

  try {
    body = await c.req.json();
  } catch {
    return c.json(
        {
          success: false,
          message: "Invalid JSON request body",
        },
        400
    );
  }

  const validation = updateApplicationStatusSchema.safeParse(body);

  if (!validation.success) {
    return c.json(
        {
          success: false,
          message: "Invalid application status",
          errors: validation.error.flatten(),
        },
        400
    );
  }

  const newStatus = validation.data.status;

  try {
    const application = await getAdminApplicationById(
        c.env.str_mock_db,
        applicationId
    );

    if (!application) {
      return c.json(
          {
            success: false,
            message: "Application not found",
          },
          404
      );
    }

    const currentStatus = application.status;

    if (!allowedTransitions[currentStatus].includes(newStatus)) {
      return c.json(
          {
            success: false,
            message: `Cannot change status from ${currentStatus} to ${newStatus}`,
          },
          409
      );
    }

    const updatedApplication = await updateApplicationStatus(
        c.env.str_mock_db,
        applicationId,
        newStatus,
        currentStatus
    );

    // Handle unsuccessful conditional status updates
    if (!updatedApplication) {
      return c.json(
          {
            success: false,
            message: "Application status has changed. Please refresh and try again.",
          },
          409
      );
    }

    // Notify BantuanKu after the status is successfully updated.
    // Keep the Worker alive until webhook delivery completes.
    c.executionCtx.waitUntil(
        sendApplicationStatusWebhook(
            c.env,
            updatedApplication
        )
    );

    return c.json({
      success: true,
      message: "Application status updated successfully",
      data: updatedApplication,
    });
  } catch (error) {
    console.error("Failed to update application status:", error);

    return c.json(
        {
          success: false,
          message: "Failed to update application status",
        },
        500
    );
  }
});

// Request temporary access to a supporting document
admin.post(
    "/applications/:id/documents/:documentId/access",
    async (c) => {
      // Apply rate limiting before processing document requests
      const clientIp =
          c.req.header("CF-Connecting-IP") || "unknown";

      try {
        const { success: allowed } =
            await c.env.STR_DOCUMENT_ACCESS_RATE_LIMITER.limit({
              key: `document-access:${clientIp}`,
            });

        if (!allowed) {
          c.header(
              "Retry-After",
              String(DOCUMENT_ACCESS_RETRY_SECONDS)
          );

          return c.json(
              {
                success: false,
                message: "Too many document access requests. Please try again later.",
              },
              429
          );
        }
      } catch {
        console.error(
            "[STR Document Access] Rate limiter unavailable"
        );

        c.header(
            "Retry-After",
            String(DOCUMENT_ACCESS_RETRY_SECONDS)
        );

        return c.json(
            {
              success: false,
              message: "Document access is temporarily unavailable. Please try again later.",
            },
            503
        );
      }

      const applicationId = c.req.param("id");
      const documentId = c.req.param("documentId");

      const validation = z.object({
        applicationId: z.uuid(),
        documentId: z.uuid(),
      }).safeParse({
        applicationId,
        documentId,
      });

      if (!validation.success) {
        return c.json(
            {
              success: false,
              message: "Invalid application or document ID",
            },
            400
        );
      }

      try {
        const application = await getAdminApplicationById(
            c.env.str_mock_db,
            applicationId
        );

        if (!application) {
          return c.json(
              {
                success: false,
                message: "Application not found",
              },
              404
          );
        }

        const documentAccess =
            await requestSupportingDocumentAccess(
                c.env,
                application,
                documentId
            );

        return c.json({
          success: true,
          message: "Supporting document access granted",
          data: documentAccess,
        });

      } catch (error) {
        if (error instanceof DocumentAccessError) {
          if (error.retryAfterSeconds !== undefined) {
            c.header(
                "Retry-After",
                String(error.retryAfterSeconds)
            );
          }

          return c.json(
              {
                success: false,
                message: error.message,
              },
              error.status
          );
        }

        console.error(
            "[STR Document Access] Unexpected request failure"
        );

        return c.json(
            {
              success: false,
              message: "Failed to obtain supporting document access",
            },
            500
        );
      }
    }
);

export default admin;
