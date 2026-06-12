import { commonRequest } from "./axios-config";
import {
  AUTH_ROUTE,
  CLIENT_ROUTE,
  CLIENT_DEPARTMENT_ROUTE,
  CLIENT_USER_ROUTE,
  CLIENT_TEMPLATE_ROUTE,
  CREATE_CUSTOMER_ROUTE,
  CREATE_PROJECT_ROUTE,
  CREATE_REPORT_VERSION_ROUTE,
  CLIENT_TEMPLATE_JSONS_ROUTE,
  CLIENT_TEMPLATE_JSONS_BY_ID_ROUTE,
  ASSIGN_USER_TO_PROJECT_ROUTE,
  CLIENT_REPORT_VERSION_SECTION_DATA_ROUTE,
  CLIENT_REPORT_OBSERVATIONS_ROUTE,
  CLIENT_REPORT_POC_ROUTE,
  CLIENT_REMARK_ROUTE,
  REPORT_VERSION_OBSERVATION_STATUSES_ROUTE,
} from "./routes";
import Cookies from "js-cookie";

// ✅ FIX: trim + fallback + debug
const BASE_URL = (process.env.NEXT_PUBLIC_API_AUTH_URL || "").trim();

// 🔥 DEBUG (remove in production)
// if (!BASE_URL) {
//   console.error("❌ BASE_URL is missing. Check .env file");
// } else {
//   console.log("✅ API BASE URL:", BASE_URL);
// }

const apiRequest = async (
  method,
  endpoint,
  data = null,
  headers = {},
  responseType = "json"
) => {
  try {
    return await commonRequest(
      method,
      `${BASE_URL}${endpoint}`,
      data,
      headers,
      responseType
    );
  } catch (error) {
    console.error(`❌ API ERROR: ${method} ${endpoint}`, error);
    throw error;
  }
};


// ================== 🔐 AUTH ==================

export const LoginUserAPI = (DATA) =>
  apiRequest("POST", `${AUTH_ROUTE}/login`, DATA);

export const VerifyOtpAPI = (DATA) =>
  apiRequest("POST", `${AUTH_ROUTE}/verify-otp`, DATA);

// ✅ NEW (Resend OTP)
export const ResendOtpAPI = (DATA) =>
  apiRequest("POST", `${AUTH_ROUTE}/resend-otp`, DATA);


export const UserDetailsAPI = () => apiRequest("GET", `/users/me`);
// ================== 🔐 FORGOT PASSWORD ==================

export const RequestForgotOtpAPI = (DATA) =>
  apiRequest("POST", `${AUTH_ROUTE}/forgot-password/request-otp`, DATA);

export const VerifyForgotOtpAPI = (DATA) =>
  apiRequest("POST", `${AUTH_ROUTE}/forgot-password/verify-otp`, DATA);

export const ResetPasswordAPI = (DATA) =>
  apiRequest("POST", `${AUTH_ROUTE}/forgot-password/reset`, DATA);



//==================Create client Admin(SUpper)=======================
export const CreateClientAdminAPI = (DATA) =>
  apiRequest("POST", `${CLIENT_ROUTE}/register`, DATA);

export const GetClientsOverviewAPI = () =>
  apiRequest("GET", `${CLIENT_ROUTE}/overview`);

export const GetClientByIdAPI = (clientId) =>
  apiRequest("GET", `${CLIENT_ROUTE}/${clientId}`);

export const UpdateClientByIdAPI = (clientId, data) =>
  apiRequest("PUT", `${CLIENT_ROUTE}/${clientId}`, data);

export const DeleteClientByIdAPI = (clientId) =>
  apiRequest("DELETE", `${CLIENT_ROUTE}/${clientId}`);



// ================== REPORT TEMPLATE ==================
export const CreateReportTemplateAPI = (formData) =>
  apiRequest("POST", `${CLIENT_TEMPLATE_ROUTE}`, formData);

export const GetAllReportTemplatesAPI = () =>
  apiRequest("GET", `${CLIENT_TEMPLATE_ROUTE}`);

export const GetReportTemplatesByIDAPI = (id) =>
  apiRequest("GET", `${CLIENT_TEMPLATE_ROUTE}/${id}`);

export const UpdateReportTemplateAPI = (id, formData) =>
  apiRequest("PUT", `${CLIENT_TEMPLATE_ROUTE}/${id}`, formData);

export const DeleteReportTemplateAPI = (id) =>
  apiRequest("DELETE", `${CLIENT_TEMPLATE_ROUTE}/${id}`);

export const GetReportTemplateByIdAPI = (reportTemplateId) => {
  return apiRequest("GET", `${CLIENT_TEMPLATE_ROUTE}/${reportTemplateId}`);
};


//=====================Report Project section Project Manager================

export const AssignUserToProjectSectionAPI = (projectSectionId, payload) =>
  apiRequest(
    "POST",
    `${ASSIGN_USER_TO_PROJECT_ROUTE}/${projectSectionId}/users`,
    payload,
    {
      "Content-Type": "application/json",
    }
  );

export const UpdateProjectSectionUsersAPI = (projectSectionId, payload) =>
  apiRequest(
    "PUT",
    `${ASSIGN_USER_TO_PROJECT_ROUTE}/${projectSectionId}/users`,
    payload
  );

export const DeleteProjectSectionUserAPI = (sectionId, mappingId) =>
  apiRequest("DELETE", `${ASSIGN_USER_TO_PROJECT_ROUTE}/${sectionId}/users/${mappingId}`);

// ================== REPORT TEMPLATE JSONS ==================

// CREATE form JSON by template ID
export const CreateReportJsonsTemplateAPI = (templateId, payload) =>
  apiRequest(
    "POST",
    `${CLIENT_TEMPLATE_JSONS_ROUTE}/${templateId}/form-jsons`,
    payload,
    {
      "Content-Type": "application/json",
    }
  );


// GET all form JSONs by template ID
export const GetReportJsonsByTemplateIdAPI = (templateId) =>
  apiRequest(
    "GET",
    `${CLIENT_TEMPLATE_JSONS_ROUTE}/${templateId}/form-jsons`
  );


// GET single form JSON by form JSON ID
export const GetReportJsonsTemplateByIdAPI = (formJsonId) =>
  apiRequest(
    "GET",
    `${CLIENT_TEMPLATE_JSONS_BY_ID_ROUTE}/${formJsonId}`
  );


// UPDATE single form JSON by form JSON ID
export const UpdateReportJsonsTemplateAPI = (formJsonId, payload) =>
  apiRequest(
    "PUT",
    `${CLIENT_TEMPLATE_JSONS_BY_ID_ROUTE}/${formJsonId}`,
    payload,
    {
      "Content-Type": "application/json",
    }
  );


// DELETE single form JSON by form JSON ID
export const DeleteReportJsonsTemplateAPI = (formJsonId) =>
  apiRequest(
    "DELETE",
    `${CLIENT_TEMPLATE_JSONS_BY_ID_ROUTE}/${formJsonId}`
  );


// ================== CLIENT DEPARTMENTS ==================

export const CreateDepartmentAPI = (data) =>
  apiRequest("POST", `${CLIENT_DEPARTMENT_ROUTE}/create`, data);

export const UpdateDepartmentAPI = (id, data) =>
  apiRequest("PATCH", `${CLIENT_DEPARTMENT_ROUTE}/${id}`, data);

export const GetAllClientDepartmentAPI = () =>
  apiRequest("GET", `${CLIENT_DEPARTMENT_ROUTE}/all`);

export const DeleteDepartmentAPI = (id) =>
  apiRequest("DELETE", `${CLIENT_DEPARTMENT_ROUTE}/${id}`);


export const CreateUserAPI = (data) =>
  apiRequest("POST", `${CLIENT_USER_ROUTE}`, data);

export const GetUsersByClientAPI = (clientId) =>
  apiRequest("GET", `${CLIENT_USER_ROUTE}/by-client/${clientId}`);

// 🔥 GET USER BY ID
export const GetUserByIdAPI = (id) =>
  apiRequest("GET", `${CLIENT_USER_ROUTE}/${id}`);

// 🔥 UPDATE USER
export const UpdateUserAPI = (id, data) =>
  apiRequest("PUT", `${CLIENT_USER_ROUTE}/${id}`, data);

export const DeleteUserAPI = (id) =>
  apiRequest("DELETE", `${CLIENT_USER_ROUTE}/${id}`);

export const GetUserByClientAPI = (id) => {
  return apiRequest("GET", `${CLIENT_USER_ROUTE}/by-client/${id}`);
};


//Create Customer API 

export const CreateCustomerAPI = (data) =>
  apiRequest("POST", `${CREATE_CUSTOMER_ROUTE}`, data);

export const UpdateCustomerAPI = (customerId, data) =>
  apiRequest("PUT", `${CREATE_CUSTOMER_ROUTE}/${customerId}`, data);

export const GetAllCustomersAPI = () =>
  apiRequest("GET", `${CREATE_CUSTOMER_ROUTE}`);

export const DeleteCustomerAPI = (id) =>
  apiRequest("DELETE", `${CREATE_CUSTOMER_ROUTE}/${id}`);

export const GetCustomerByIdAPI = (id) =>
  apiRequest("GET", `${CREATE_CUSTOMER_ROUTE}/${id}`);


//Client Apis for project creation and management

export const CreateProjectAPI = (data) =>
  apiRequest("POST", `${CREATE_PROJECT_ROUTE}`, data);

export const GetAllProjectsAPI = () => {
  return apiRequest("GET", `${CREATE_PROJECT_ROUTE}`);
};

export const UpdateProjectAPI = (projectId, data) => {
  return apiRequest("PUT", `${CREATE_PROJECT_ROUTE}/${projectId}`, data);
};

export const DeleteProjectAPI = (id) => {
  return apiRequest("DELETE", `${CREATE_PROJECT_ROUTE}/${id}`);
};

export const GetProjectByIdAPI = (id) =>
  apiRequest("GET", `${CREATE_PROJECT_ROUTE}/${id}`);


const buildReportVersionPayload = (payload = {}) => ({
  ...payload,
  cloneLastReport: payload?.cloneLastReport ?? false,
});


//Create-report-version
export const CreateReportVersionAPI = (payload) => {
  return apiRequest(
    "POST",
    `${CREATE_REPORT_VERSION_ROUTE}`,
    buildReportVersionPayload(payload)
  );
};

export const updateReportVersionAPI = (id, payload) =>
  apiRequest(
    "PUT",
    `${CREATE_REPORT_VERSION_ROUTE}/${id}`,
    buildReportVersionPayload(payload)
  );


export const SaveReportDataAPI = (reportVersionId, payload) =>
  apiRequest(
    "PUT",
    `${CREATE_REPORT_VERSION_ROUTE}/${reportVersionId}/report-data`,
    payload
  );

export const GetReportVersionById = (reportVersionId) =>
  apiRequest("GET", `${CREATE_REPORT_VERSION_ROUTE}/${reportVersionId}`);




// ================== REPORT VERSION STATUS WORKFLOW ==================

// 🔥 COMMON STATUS UPDATE (UNDER_REVIEW, REVIEWED, APPROVED, PUBLISHED)
export const UpdateReportStatusAPI = (reportVersionId, data) =>
  apiRequest(
    "PUT",
    `${CREATE_REPORT_VERSION_ROUTE}/${reportVersionId}/status`,
    data
  );


// ================== STATUS SHORTCUTS ==================

// 👉 Under Review
export const MarkUnderReviewAPI = (id) =>
  UpdateReportStatusAPI(id, {
    status: "UNDER_REVIEW",
  });

// 👉 Reviewed
export const MarkReviewedAPI = (id) =>
  UpdateReportStatusAPI(id, {
    status: "REVIEWED",
  });

// 👉 Approved
export const MarkApprovedAPI = (id) =>
  UpdateReportStatusAPI(id, {
    status: "APPROVED",
  });

// 👉 Published
export const MarkPublishedAPI = (id) =>
  UpdateReportStatusAPI(id, {
    status: "PUBLISHED",
  });



// ================== WORKFLOW (REJECT / ARCHIVE) ==================

// 🔥 Reject with remark
export const RejectReportAPI = (reportVersionId, remarks) =>
  apiRequest(
    "PUT",
    `${CREATE_REPORT_VERSION_ROUTE}/${reportVersionId}/workflow`,
    {
      status: "REJECTED",
      remarks,
    }
  );


// 🔥 Archive
export const ArchiveReportAPI = (reportVersionId, remarks = "") =>
  apiRequest(
    "PUT",
    `${CREATE_REPORT_VERSION_ROUTE}/${reportVersionId}/workflow`,
    {
      status: "ARCHIVED",
      remarks,
    }
  );

// ===============Image post and get ==============



// * ================== UPLOAD REPORT FILE ==================

export const uploadReportFileAPI = (formData) => {
  return apiRequest(
    "POST",
    `/report-files`, // 🔥 FIXED (not CREATE_PROJECT_ROUTE)
    formData
  );
};



// ================== REPORT FILE STREAM ==================

const normalizeStoragePath = (filePath = "") => {
  return String(filePath)
    .trim()
    .replace(/^\/+/, "")
    .replace(/^api\/storage\/stream\//, "")
    .replace(/^storage\/stream\//, "");
};

export const getReportFileStreamAPI = (filePath, download = false) => {
  const cleanPath = normalizeStoragePath(filePath);

  return apiRequest(
    "GET",
    `/storage/stream/${cleanPath}?download=${download}`,
    null,
    {},
    "blob"
  );
};


// Dwonloading PDF
export const downloadReportPDFAPI = (filePath, download = true) => {
  const cleanPath = normalizeStoragePath(filePath);
  return apiRequest(
    "GET",
    `/storage/stream/${cleanPath}?download=${download}`,
    null,
    {},
    "blob"
  );
};

//+++++++++++++++++Report Generate API+++++++++++++++++++++++

// ================== GENERATE REPORT ==================
export const getExecutePythonReportAPI = (reportVersionId) =>
  apiRequest(
    "GET",
    `${CREATE_REPORT_VERSION_ROUTE}/${reportVersionId}/execute-python`
  );




///===============Report Version data filled api======

export const UpdateReportVersionSectionDataAPI = (id, payload) =>
  apiRequest(
    "PUT",
    `${CLIENT_REPORT_VERSION_SECTION_DATA_ROUTE}/${id}`,
    payload,
    {
      "Content-Type": "application/json",
    }
  );


//=================Observation APIs=================
export const CreateObservationAPI = (DATA) =>
  apiRequest("POST", `${CLIENT_REPORT_OBSERVATIONS_ROUTE}`, DATA, {
    "Content-Type": "application/json",
  });

export const UpdateObservationAPI = (id, DATA) =>
  apiRequest("PUT", `${CLIENT_REPORT_OBSERVATIONS_ROUTE}/${id}`, DATA, {
    "Content-Type": "application/json",
  });

export const DeleteObservationAPI = (id) =>
  apiRequest("DELETE", `${CLIENT_REPORT_OBSERVATIONS_ROUTE}/${id}`);

export const GetObservationByIdAPI = (id) =>
  apiRequest("GET", `${CLIENT_REPORT_OBSERVATIONS_ROUTE}/${id}`);

export const GetObservationsByReportProjectIdAPI = (reportProjectId) =>
  apiRequest(
    "GET",
    `${CLIENT_REPORT_OBSERVATIONS_ROUTE}/project/${reportProjectId}`
  );



//====Observation status api after version 1 report

export const UpsertReportVersionObservationStatusAPI = (data) =>
  apiRequest(
    "POST",
    `${REPORT_VERSION_OBSERVATION_STATUSES_ROUTE}/upsert`,
    data
  );

export const UpdateReportVersionObservationStatusAPI = (
  observationStatusId,
  data
) =>
  apiRequest(
    "PUT",
    `${REPORT_VERSION_OBSERVATION_STATUSES_ROUTE}/${observationStatusId}`,
    data,
    {
      "Content-Type": "application/json",
    }
  );

export const GetReportVersionObservationStatusAPI = (
  reportVersionId,
  observationId
) =>
  apiRequest(
    "GET",
    `${REPORT_VERSION_OBSERVATION_STATUSES_ROUTE}/version/${reportVersionId}/observation/${observationId}`
  );

export const GetAllObservationStatusesByReportVersionAPI = (reportVersionId) =>
  apiRequest(
    "GET",
    `${REPORT_VERSION_OBSERVATION_STATUSES_ROUTE}/version/${reportVersionId}`
  );



//=================POC APIs=================
export const CreatePOCAPI = (DATA) =>
  apiRequest("POST", `${CLIENT_REPORT_POC_ROUTE}`, DATA, {
    "Content-Type": "application/json",
  });

export const UpdatePOCAPI = (id, DATA) =>
  apiRequest("PUT", `${CLIENT_REPORT_POC_ROUTE}/${id}`, DATA, {
    "Content-Type": "application/json",
  });

export const GetPOCBYObservationIdAPI = (observationId) =>
  apiRequest(
    "GET",
    `${CLIENT_REPORT_POC_ROUTE}/observation/${observationId}`
  );

export const DeletePOCAPI = (id) =>
  apiRequest("DELETE", `${CLIENT_REPORT_POC_ROUTE}/${id}`);


//=================Client Remark API=================

export const createClientRemarkAPI = (DATA) =>
  apiRequest("POST", `${CLIENT_REMARK_ROUTE}`, DATA, {
    "Content-Type": "application/json",
  });

export const updateClientRemarkAPI = (id, DATA) =>
  apiRequest("PUT", `${CLIENT_REMARK_ROUTE}/${id}`, DATA, {
    "Content-Type": "application/json",
  });

export const GetClientRemarkByIdAPI = (id) =>
  apiRequest("GET", `${CLIENT_REMARK_ROUTE}/${id}`);

export const DeleteClientRemarkAPI = (id) =>
  apiRequest("DELETE", `${CLIENT_REMARK_ROUTE}/${id}`);

export const GetClientRemarksByObservationIdAPI = (observationId) =>
  apiRequest(
    "GET",
    `${CLIENT_REMARK_ROUTE}/observation/${observationId}`
  );
