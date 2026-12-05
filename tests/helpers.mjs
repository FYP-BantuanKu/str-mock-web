import assert from "node:assert/strict";

const API_BASE_URL = "http://localhost:8788/api/v1";

const API_KEY = "str-test-client-key";
const ADMIN_API_KEY = "str-test-admin-key";

const REQUEST_TIMEOUT_MS = 15000;

export function requireApiKey() {
    return API_KEY;
}

export function requireAdminApiKey() {
    return ADMIN_API_KEY;
}

// Send requests to the isolated local Worker
export async function apiRequest(
    path,
    {
        method = "GET",
        body,
        authenticated = true,
        admin = false,
        apiKey,
        headers = {},
    } = {}
) {
    const baseUrl = new URL(`${API_BASE_URL}/`);
    const url = new URL(
        path.replace(/^\/+/, ""),
        baseUrl
    );

    assert.equal(
        url.origin,
        baseUrl.origin,
        "Test requests must target the local test Worker"
    );

    assert.ok(
        url.pathname.startsWith(baseUrl.pathname),
        "Test requests must target the local API"
    );

    const requestHeaders = new Headers({
        Accept: "application/json",
        ...headers,
    });

    if (authenticated) {
        const token = apiKey ?? (
            admin
                ? requireAdminApiKey()
                : requireApiKey()
        );

        requestHeaders.set(
            "Authorization",
            `Bearer ${token}`
        );
    }

    if (body !== undefined) {
        requestHeaders.set(
            "Content-Type",
            "application/json"
        );
    }

    const response = await fetch(url, {
        method,
        headers: requestHeaders,
        body: body === undefined
            ? undefined
            : JSON.stringify(body),
        signal: AbortSignal.timeout(
            REQUEST_TIMEOUT_MS
        ),
        redirect: "error",
    });

    const responseText = await response.text();

    let data;

    try {
        data = JSON.parse(responseText);
    } catch {
        assert.fail(
            `Expected JSON response from ${method} ${path}. ` +
            `Received HTTP ${response.status}`
        );
    }

    return {
        status: response.status,
        ok: response.ok,
        headers: response.headers,
        data,
    };
}

// Check API availability
export async function getApiHealth() {
    return apiRequest("/health", {
        authenticated: false,
    });
}

// Check database availability
export async function getDatabaseHealth() {
    return apiRequest("/health/db", {
        authenticated: false,
    });
}

// Submit an STR application
export async function submitApplication(
    payload,
    options = {}
) {
    return apiRequest("/applications", {
        ...options,
        method: "POST",
        body: payload,
    });
}

// Retrieve an application using administrator access
export async function getAdminApplication(
    applicationId,
    options = {}
) {
    const response = await apiRequest(
        "/admin/applications",
        {
            ...options,
            method: "GET",
            admin: true,
        }
    );

    const result = assertSuccessResponse(response);

    assert.ok(
        Array.isArray(result.data),
        "Expected an application list"
    );

    const application = result.data.find(
        (item) => item.id === applicationId
    );

    assert.ok(
        application,
        `Application ${applicationId} not found`
    );

    return {
        ...response,
        data: {
            ...result,
            data: application,
        },
    };
}

// Request supporting document access
export async function getSupportingDocumentAccess(
    applicationId,
    documentId,
    options = {}
) {
    return apiRequest(
        `/admin/applications/${encodeURIComponent(applicationId)}` +
        `/documents/${encodeURIComponent(documentId)}/access`,
        {
            ...options,
            method: "POST",
            admin: true,
        }
    );
}

// Authenticate an administrator
export async function loginAdmin(
    username = "test-admin",
    password = "str-test-admin-password",
    options = {}
) {
    return apiRequest("/admin/auth/login", {
        ...options,
        method: "POST",
        authenticated: false,
        body: {
            username,
            password,
        },
    });
}

// Extract the administrator session cookie
export function extractSessionCookie(response) {
    const setCookie = response.headers.get("set-cookie");

    assert.ok(
        setCookie,
        "Login response must contain a session cookie"
    );

    const cookie = setCookie.split(";")[0];

    assert.ok(
        cookie.startsWith("str_admin_session="),
        "Unexpected administrator session cookie"
    );

    assert.ok(
        cookie.slice("str_admin_session=".length).trim(),
        "Session token must not be empty"
    );

    return cookie;
}

// Invalidate the administrator session
export async function logoutAdmin(cookie) {
    return apiRequest("/admin/auth/logout", {
        method: "POST",
        authenticated: false,
        headers: {
            Cookie: cookie,
        },
    });
}

// Validate nonempty strings
export function assertNonEmptyString(value, fieldName) {
    assert.equal(
        typeof value,
        "string",
        `${fieldName} must be a string`
    );

    assert.ok(
        value.trim().length > 0,
        `${fieldName} must not be empty`
    );
}

// Validate successful API responses
export function assertSuccessResponse(
    response,
    expectedStatus = 200
) {
    assert.equal(
        response.status,
        expectedStatus,
        "Unexpected HTTP status"
    );

    assert.equal(response.ok, true);

    assert.equal(
        response.data.success,
        true,
        "Expected a successful API response"
    );

    return response.data;
}

// Validate unsuccessful API responses
export function assertErrorResponse(
    response,
    expectedStatus
) {
    assert.equal(
        response.status,
        expectedStatus,
        "Unexpected HTTP status"
    );

    assert.equal(response.ok, false);

    assert.equal(
        response.data.success,
        false,
        "Expected an unsuccessful API response"
    );

    assertNonEmptyString(
        response.data.message,
        "Error message"
    );

    return response.data;
}

// Verify that sensitive responses cannot be cached
export function assertNoStore(response) {
    const cacheControl = response.headers.get(
        "cache-control"
    );

    assert.ok(
        cacheControl,
        "Cache-Control header is missing"
    );

    assert.ok(
        cacheControl
            .split(",")
            .some(
                (directive) =>
                    directive.trim().toLowerCase() === "no-store"
            ),
        "Response must not be cached"
    );
}

// Validate rate limiting response headers
export function assertRetryAfter(
    response,
    expectedSeconds
) {
    const value = response.headers.get("retry-after");

    assert.ok(
        value,
        "Retry-After header is missing"
    );

    assert.match(value, /^\d+$/);

    const seconds = Number(value);

    assert.ok(
        Number.isSafeInteger(seconds) && seconds > 0,
        "Retry-After must be a positive integer"
    );

    if (expectedSeconds !== undefined) {
        assert.equal(seconds, expectedSeconds);
    }

    return seconds;
}
