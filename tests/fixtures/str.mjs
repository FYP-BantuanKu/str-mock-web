import { randomUUID } from "node:crypto";

export const TEST_DOCUMENT_ACCESS_URL =
    "https://bantuanku.example.test/functions/v1/get-supporting-document-access";

export const TEST_DOCUMENT_ACCESS_SECRET =
    "str-test-document-access-secret";

// Create supporting document metadata
export function createSupportingDocument(overrides = {}) {
    return {
        documentId: randomUUID(),
        requirementType: "income_proof",
        documentType: "income_proof",
        originalFilename: "test-income-proof.pdf",
        mimeType: "application/pdf",
        fileSizeBytes: 102400,
        issuedAt: null,
        expiresAt: null,
        ...overrides,
    };
}

// Create valid STR application data
export function createStrApplicationData(overrides = {}) {
    return {
        schemaVersion: 1,
        applicant: {
            fullName: "Test Applicant",
            identificationNo: "900101010001",
            dateOfBirth: "1990-01-01",
            gender: "male",
            citizenship: "Malaysian",
            maritalStatus: "single",
        },
        contact: {
            mobilePhone: "0123456789",
            homePhone: null,
            email: "test@example.com",
        },
        address: {
            addressLine1: "123 Jalan Test",
            addressLine2: null,
            postcode: "50000",
            city: "Kuala Lumpur",
            stateTerritory: "Kuala Lumpur",
            countryCode: "MY",
        },
        financial: {
            monthlyPersonalIncome: 1500,
            monthlyHouseholdIncome: 1500,
            incomeSource: "Employment",
        },
        employment: {
            occupation: "Retail Assistant",
            employmentStatus: "employed",
            isStudent: false,
            studyMode: null,
            institutionType: null,
        },
        household: {
            members: [],
            informationComplete: true,
        },
        supportingDocuments: [
            createSupportingDocument(),
        ],
        ...overrides,
    };
}

// Create an STR application submission payload
export function createStrApplicationPayload(overrides = {}) {
    const applicationData =
        overrides.applicationData ?? createStrApplicationData();

    return {
        externalApplicationId: randomUUID(),
        applicantName: applicationData.applicant.fullName,
        applicationYear: 2027,
        applicationData,
        ...overrides,
    };
}

// Create a stored STR application record
export function createStoredStrApplication(
    applicationData = createStrApplicationData(),
    overrides = {}
) {
    const timestamp = new Date().toISOString();

    return {
        id: randomUUID(),
        client_id: "development-client",
        external_application_id: randomUUID(),
        reference_no: `STR-TEST-${randomUUID()}`,
        applicant_name: applicationData.applicant.fullName,
        application_year: 2027,
        application_data: JSON.stringify(applicationData),
        status: "submitted",
        submitted_at: timestamp,
        updated_at: timestamp,
        ...overrides,
    };
}

// Create isolated document access configuration
export function createDocumentAccessEnv(overrides = {}) {
    return {
        DOCUMENT_ACCESS_URL: TEST_DOCUMENT_ACCESS_URL,
        DOCUMENT_ACCESS_SECRET: TEST_DOCUMENT_ACCESS_SECRET,
        ...overrides,
    };
}

// Create a synthetic signed storage URL
export function createSignedDocumentUrl(
    documentId = randomUUID()
) {
    const origin = new URL(
        TEST_DOCUMENT_ACCESS_URL
    ).origin;

    const userId = randomUUID();

    const url = new URL(
        `/storage/v1/object/sign/user-documents/` +
        `${userId}/income_proof/${documentId}.pdf`,
        origin
    );

    url.searchParams.set(
        "token",
        "synthetic-test-token"
    );

    return url.toString();
}

// Create a successful document access result
export function createDocumentAccessResult(
    document,
    overrides = {}
) {
    return {
        documentId: document.documentId,
        originalFilename: document.originalFilename,
        mimeType: document.mimeType,
        signedUrl: createSignedDocumentUrl(
            document.documentId
        ),
        expiresIn: 300,
        ...overrides,
    };
}

// Create a successful BantuanKu response
export function createDocumentAccessResponse(
    document,
    overrides = {}
) {
    return {
        success: true,
        data: createDocumentAccessResult(
            document,
            overrides
        ),
    };
}
