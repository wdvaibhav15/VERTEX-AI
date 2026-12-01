import { api } from "../utils/axios";

// Create rootFolder API
export const createRootFolder = async ({projectId, projectName}) => {
  try {
    const { data } = await api.post("/api/file/create-root-folder",{
      projectId, 
      projectName
    });

    return data;
  } catch (error) {
    console.error(
      "Login API Error:",
      error.response?.data || error.message
    );

    throw error;
  }
};

// create a new folder API
export const createFolder = async ({projectId, parentId, name}) => {
  try {
    const { data } = await api.post("/api/file/create-folder",{
      projectId, 
      parentId, 
      name
    });

    return data;
  } catch (error) {
    console.error(
      "Login API Error:",
      error.response?.data || error.message
    );

    throw error;
  }
};

// create file API
export const createFile = async ({ projectId, parentId, name, content="", language="plaintext" }) => {
  try {
    const { data } = await api.post("/api/file/create-file",{
      projectId, 
      parentId, 
      name, 
      content, 
      language 
    });

    return data;
  } catch (error) {
    console.error(
      "Login API Error:",
      error.response?.data || error.message
    );

    throw error;
  }
};

// update file API
export const updateFile = async ({ name, content, id }) => {
  try {
    const { data } = await api.post(`/api/file/upload/${id}`, {
      name,
      content,
    });

    return data;
  } catch (error) {
    console.error(
      "Update File API Error:",
      error.response?.data || error.message
    );

    throw error;
  }
};

// delete file by id
export const deleteFile = async (id) => {
  try {
    const { data } = await api.delete(`/api/file/${id}`);

    return data;
  } catch (error) {
    console.error(
      "Login API Error:",
      error.response?.data || error.message
    );

    throw error;
  }
};

// get file by id
export const getFile = async (id) => {
  try {
    const { data } = await api.get(`/api/file/${id}`);

    return data;
  } catch (error) {
    console.error(
      "Login API Error:",
      error.response?.data || error.message
    );

    throw error;
  }
};

// get complete tree by id
export const getTree = async (projectId) => {
  try {
    const { data } = await api.get(`/api/file/tree/${projectId}`);

    return data;
  } catch (error) {
    console.error(
      "Login API Error:",
      error.response?.data || error.message
    );

    throw error;
  }
};
