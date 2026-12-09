import axios from "axios";
import dotenv from "dotenv";

dotenv.config();

const File_url = (process.env.FILE_SERVICE_URL || "").replace(/\/+$/, "");

const getAuthHeaders = (userId) => ({
  headers: {
    "x-user-id": String(userId ?? ""),
  },
});

const handleApiError = (action, error) => {
  const status = error.response?.status;
  const serverMessage =
    error.response?.data?.message ||
    (typeof error.response?.data === "string" ? error.response.data : null);
  const message = serverMessage || error.message || `${action} failed`;

  console.error(`[fetchFileAPIs:${action}]`, status ?? "", message);
  throw new Error(message);
};

// folder creation
export const createFolder = async ({ projectId, parentId, name, userId }) => {
  try {
    const { data } = await axios.post(
      `${File_url}/create-folder`,
      { projectId, parentId, name },
      getAuthHeaders(userId)
    );
    return data;
  } catch (error) {
    handleApiError("createFolder", error);
  }
};

// file creation
export const createFile = async ({
  projectId,
  parentId,
  name,
  content = "",
  language = "plaintext",
  userId,
}) => {
  try {
    const { data } = await axios.post(
      `${File_url}/create-file`,
      { projectId, name, parentId, content, language },
      getAuthHeaders(userId)
    );
    return data;
  } catch (error) {
    handleApiError("createFile", error);
  }
};

// update file
export const updateFile = async ({ name, content = "", userId, id }) => {
  try {
    // Ensure method & path match your file service route on port 3003
    const { data } = await axios.put(
      `${File_url}/update/${id}`,
      { name, content },
      getAuthHeaders(userId)
    );
    return data;
  } catch (error) {
    handleApiError("updateFile", error);
  }
};

// delete file
export const deleteFile = async ({ id, userId }) => {
  try {
    const { data } = await axios.delete(
      `${File_url}/${id}`,
      getAuthHeaders(userId)
    );
    return data;
  } catch (error) {
    handleApiError("deleteFile", error);
  }
};

// get tree
export const getTree = async ({ projectId, userId }) => {
  try {
    const { data } = await axios.get(
      `${File_url}/tree/${projectId}`,
      getAuthHeaders(userId)
    );
    return data;
  } catch (error) {
    handleApiError("getTree", error);
  }
};

// get file
export const getFile = async ({ id, userId }) => {
  try {
    const { data } = await axios.get(
      `${File_url}/${id}`,
      getAuthHeaders(userId)
    );
    return data;
  } catch (error) {
    handleApiError("getFile", error);
  }
};