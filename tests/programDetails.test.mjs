import assert from "node:assert/strict";
import { test } from "node:test";

import {
    apiRequest,
    assertSuccessResponse,
    assertErrorResponse,
    assertNonEmptyString,
} from "./helpers.mjs";

const ENDPOINT = "/programs/STR/details";

const SUPPORTED_LANGUAGES = ["en", "ms", "zh"];

const CONTENT_STRING_FIELDS = [
    "description",
    "benefitSummary",
    "applicationPeriod",
];

const CONTENT_ARRAY_FIELDS = [
    "eligibilityRequirements",
    "benefits",
    "requiredDocuments",
    "applicationProcedures",
    "notes",
];

async function getProgramDetails(query = "") {
    return apiRequest(`${ENDPOINT}${query}`, {
        authenticated: false,
    });
}

function assertProgramDetails(data, language) {
    assert.equal(data.programCode, "STR");
    assert.equal(data.schemeYear, 2026);
    assert.equal(data.language, language);

    assertNonEmptyString(data.officialUrl, "officialUrl");
    assertNonEmptyString(data.updatedAt, "updatedAt");

    assert.equal(
        data.officialUrl,
        "https://bantuantunai.hasil.gov.my/"
    );

    assert.equal(data.lastReviewedAt, "2026-09-14");

    assert.ok(data.content);
    assert.equal(typeof data.content, "object");

    for (const field of CONTENT_STRING_FIELDS) {
        assertNonEmptyString(
            data.content[field],
            `content.${field}`
        );
    }

    for (const field of CONTENT_ARRAY_FIELDS) {
        const items = data.content[field];

        assert.ok(
            Array.isArray(items),
            `${field} must be an array`
        );

        assert.ok(
            items.length > 0,
            `${field} must not be empty`
        );

        for (const item of items) {
            assertNonEmptyString(item, field);
        }
    }

    assert.ok(Array.isArray(data.sources));
    assert.equal(data.sources.length, 5);

    for (const source of data.sources) {
        assertNonEmptyString(source.name, "source.name");
        assertNonEmptyString(source.url, "source.url");

        assert.equal(
            new URL(source.url).protocol,
            "https:"
        );
    }
}

for (const language of SUPPORTED_LANGUAGES) {
    test(`Retrieve STR program details in ${language}`, async () => {
        const response = await getProgramDetails(
            `?language=${language}`
        );

        const result = assertSuccessResponse(response);

        assertProgramDetails(result.data, language);
    });
}

test("Default language is English", async () => {
    const response = await getProgramDetails();

    const result = assertSuccessResponse(response);

    assertProgramDetails(result.data, "en");
});

test("Retrieve details for a specified scheme year", async () => {
    const response = await getProgramDetails(
        "?language=en&year=2026"
    );

    const result = assertSuccessResponse(response);

    assertProgramDetails(result.data, "en");
});

test("Program content differs between languages", async () => {
    const descriptions = [];

    for (const language of SUPPORTED_LANGUAGES) {
        const response = await getProgramDetails(
            `?language=${language}`
        );

        const result = assertSuccessResponse(response);

        descriptions.push(result.data.content.description);
    }

    assert.equal(
        new Set(descriptions).size,
        SUPPORTED_LANGUAGES.length
    );
});

test("Reject unsupported language", async () => {
    const response = await getProgramDetails("?language=fr");

    assertErrorResponse(response, 400);
});

test("Reject empty language", async () => {
    const response = await getProgramDetails("?language=");

    assertErrorResponse(response, 400);
});

test("Reject invalid scheme year", async () => {
    const response = await getProgramDetails("?year=abc");

    assertErrorResponse(response, 400);
});

test("Reject empty scheme year", async () => {
    const response = await getProgramDetails("?year=");

    assertErrorResponse(response, 400);
});

test("Return 404 for unavailable scheme year", async () => {
    const response = await getProgramDetails("?year=2099");

    assertErrorResponse(response, 404);
});

test("Existing eligibility endpoint remains functional", async () => {
    const response = await apiRequest(
        "/programs/STR/eligibility?year=2026",
        {
            authenticated: false,
        }
    );

    const result = assertSuccessResponse(response);

    assert.equal(result.data.programCode, "STR");
    assert.equal(result.data.schemeYear, 2026);
    assert.equal(result.data.version, 1);

    assert.ok(Array.isArray(result.data.criteria.rules));
    assert.equal(result.data.criteria.rules.length, 4);
});

