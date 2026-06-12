import axios from 'axios';
import Cookies from 'js-cookie';
import toast from 'react-hot-toast';
import { APPLICATION_JSON_HEADER } from './headers';

// ✅ axios instance
const axiosInstance = axios.create();
let isForceLogoutInProgress = false;

const forceLogoutOnce = () => {
    if (isForceLogoutInProgress) return;
    isForceLogoutInProgress = true;

    Cookies.remove('token');
    toast.error("Session expired. Please login again.");

    if (typeof window !== "undefined" && window.location.pathname !== "/auth/login") {
        window.location.replace('/auth/login');
    }
};

// ✅ REQUEST INTERCEPTOR
axiosInstance.interceptors.request.use(
    (config) => {
        const token = Cookies.get('token');

        if (token) {
            config.headers = config.headers || {};
            config.headers.Authorization = `Bearer ${token}`;
        }

        return config;
    },
    (error) => Promise.reject(error)
);

// ✅ RESPONSE INTERCEPTOR (NO GENERIC TOAST HERE ❌)
axiosInstance.interceptors.response.use(
    (response) => response,
    (error) => {
        const status = error?.response?.status;
        const hasToken = !!Cookies.get('token');

        if (status === 401 && hasToken) {
            // Token expired/unauthorized -> logout immediately (single-shot)
            forceLogoutOnce();
        }

        return Promise.reject(error);
    }
);

export default axiosInstance;

// ✅ COMMON REQUEST (MAIN ERROR HANDLER)
export const commonRequest = async (
    method,
    url,
    body = null,
    customHeaders = {},
    responseType = 'json'
) => {
    try {
        const isFormData =
            typeof FormData !== "undefined" && body instanceof FormData;

        const headers = {
            ...customHeaders,
        };

        if (!isFormData && body != null && !headers["Content-Type"]) {
            headers["Content-Type"] = "application/json";
        }

        const requestConfig = {
            method,
            url,
            headers,
            responseType,
        };

        if (body != null) {
            requestConfig.data = body;
        }

        const response = await axiosInstance(requestConfig);

        return response;

    } catch (error) {
        const statusCode = error?.response?.status;

        if (statusCode === 401) {
            return (
                error?.response || {
                    status: 401,
                    data: {
                        success: false,
                        message: "Session expired. Please login again.",
                    },
                }
            );
        }

        const message =
            error?.response?.data?.message ||
            error?.response?.data?.errors?.[0] ||
            error?.response?.data?.error ||
            error?.message ||
            "Something went wrong 🚨";

        if (!error?.config?.skipGlobalError) {
            toast.error(message);
        }

        return (
            error?.response || {
                status: 500,
                data: {
                    success: false,
                    message,
                },
            }
        );
    }
};