import { Hono } from "hono";
import { AppEnv } from "../types";

const programs = new Hono<AppEnv>();

// Rate limit
programs.use("/STR/eligibility", async (c, next) => {
  const clientIp = c.req.header("CF-Connecting-IP") ?? "unknown";

  const { success } =
    await c.env.STR_ELIGIBILITY_RATE_LIMITER.limit({
      key: `str-eligibility:${clientIp}`,
    });

  if (!success) {
    c.header("Retry-After", "60");

    return c.json(
        {
          success: false,
          message: "Too many requests. Please try again later.",
        },
        429
    );
  }

  await next();
});

// Rate limit program information requests
programs.use("/STR/details", async (c, next) => {
  const clientIp =
      c.req.header("CF-Connecting-IP") ?? "unknown";

  const { success } =
      await c.env.STR_PROGRAM_DETAILS_RATE_LIMITER.limit({
        key: `str-program-details:${clientIp}`,
      });

  if (!success) {
    c.header("Retry-After", "60");

    return c.json(
        {
          success: false,
          message: "Too many requests. Please try again later.",
        },
        429
    );
  }

  await next();
});

interface StrEligibilityRow {
  program_code: string;
  program_name: string;
  scheme_year: number;
  criteria_json: string;
  version: number;
  updated_at: string;
}

interface StrProgramDetailsRow {
  program_code: string;
  scheme_year: number;
  language: string;
  content_json: string;
  sources_json: string;
  official_url: string;
  last_reviewed_at: string | null;
  updated_at: string;
}

programs.get("/STR/eligibility", async (c) => {
  const yearParam = c.req.query("year");

  if (
      yearParam !== undefined &&
      !/^\d{4}$/.test(yearParam)
  ) {
    return c.json(
        {
          success: false,
          message: "Invalid scheme year",
        },
        400
    );
  }

  const year = yearParam ? Number(yearParam) : null;

  try {
    const db = c.env.str_mock_db;

    const row = year !== null ? await db
            .prepare(`
                select program_code,
                    program_name,
                    scheme_year,
                    criteria_json,
                    version,
                    updated_at
                from str_eligibility_criteria
                where program_code = 'STR'
                  and scheme_year = ?
                  and is_active = 1 limit 1
            `)
            .bind(year)
            .first<StrEligibilityRow>()
        : await db
            .prepare(`
                select program_code,
                    program_name,
                    scheme_year,
                    criteria_json,
                    version,
                    updated_at
                from str_eligibility_criteria
                where program_code = 'STR'
                  and is_active = 1
                order by scheme_year desc limit 1
            `)
            .first<StrEligibilityRow>();

    if (!row) {
      return c.json(
          {
            success: false,
            message: "Active STR eligibility criteria not found",
          },
          404
      );
    }

    const criteria: unknown = JSON.parse(row.criteria_json);

    return c.json({
      success: true,
      data: {
        programCode: row.program_code,
        programName: row.program_name,
        schemeYear: row.scheme_year,
        version: row.version,
        updatedAt: row.updated_at,
        criteria,
      },
    });
  } catch (error) {
    console.error("Failed to retrieve STR eligibility criteria:", error);

    return c.json(
        {
          success: false,
          message: "Failed to retrieve STR eligibility criteria",
        },
        500
    );
  }
});

// Retrieve localized STR program information
programs.get("/STR/details", async (c) => {
  const language = c.req.query("language") ?? "en";
  const yearParam = c.req.query("year");

  if (!["en", "ms", "zh"].includes(language)) {
    return c.json(
        {
          success: false,
          message: "Unsupported language",
        },
        400
    );
  }

  if (
      yearParam !== undefined &&
      !/^\d{4}$/.test(yearParam)
  ) {
    return c.json(
        {
          success: false,
          message: "Invalid scheme year",
        },
        400
    );
  }

  const year =
      yearParam !== undefined
          ? Number(yearParam)
          : null;

  try {
    const db = c.env.str_mock_db;

    const query = `
        select
            program_code,
            scheme_year,
            language,
            content_json,
            sources_json,
            official_url,
            last_reviewed_at,
            updated_at
        from str_program_details
        where program_code = 'STR'
          and language = ?
          and is_active = 1
    `;

    const row = year !== null
        ? await db
            .prepare(`
                ${query}
                and scheme_year = ?
                limit 1
            `)
            .bind(language, year)
            .first<StrProgramDetailsRow>()
        : await db
            .prepare(`
                ${query}
                order by scheme_year desc
                limit 1
            `)
            .bind(language)
            .first<StrProgramDetailsRow>();

    if (!row) {
      return c.json(
          {
            success: false,
            message: "Active STR program details not found",
          },
          404
      );
    }

    const content: unknown =
        JSON.parse(row.content_json);

    const sources: unknown =
        JSON.parse(row.sources_json);

    return c.json({
      success: true,
      data: {
        programCode: row.program_code,
        schemeYear: row.scheme_year,
        language: row.language,
        officialUrl: row.official_url,
        lastReviewedAt: row.last_reviewed_at,
        updatedAt: row.updated_at,
        content,
        sources,
      },
    });
  } catch (error) {
    console.error(
        "Failed to retrieve STR program details:",
        error
    );

    return c.json(
        {
          success: false,
          message: "Failed to retrieve STR program details",
        },
        500
    );
  }
});

export default programs;
