export const getApiErrorMessage = (
    error,
    fallback = "Something went wrong. Please try again."
) => {

    if (
        error.code === "ECONNABORTED" ||
        error.code === "ETIMEDOUT"
    ) {
        return "The request timed out. Please check and try again.";
    }

    if (!error.response && error.request) {
        return "Unable to connect to the server. Please check your connection.";
    }

    const status = error.response?.status;

    if (status === 429) {
        return "Too many requests. Please try again later.";
    }

    if (status >= 500) {
        return "Server error. Please try again later.";
    }

    const serverMessage = error.response?.data?.message;

    if (typeof serverMessage === "string" && serverMessage.trim()) {
        return serverMessage;
    }

    return fallback;

};