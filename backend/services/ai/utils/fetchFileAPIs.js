import axios from "axios"
import dotenv from "dotenv"
dotenv.config()

const File_url=process.env.FILE_SERVICE_URL
// folder creation
export const createFolder = async ({projectId,parentId,name,userId}) => {
  try {
    const {data}=await axios.post(`${File_url}/create-folder`,
      {projectId,parentId,name},
      {headers:{
        "x-user-id":String(userId)
      }}
    )

    return data
  } catch (error) {
    console.log(error)
    throw new Error(error)
  }
}

// file creation
export const createFile = async ({projectId,parentId,name, content="", language="plaintext", userId}) => {
  try {
    const {data}=await axios.post(`${File_url}/create-file`,
      {projectId, name, parentId, content, language},
      {headers:{
        "x-user-id":String(userId)
      }}
    )

    return data
  } catch (error) {
    console.log(error)
    throw new Error(error)
  }
}

// update file
export const updateFile = async ({name, content="", userId, id}) => {
  try {
    const {data}=await axios.post(`${File_url}/update/${id}`,
      { name,content},
      {headers:{
        "x-user-id":String(userId)
      }}
    )

    return data
  } catch (error) {
    console.log(error)
    throw new Error(error)
  }
}

// delete file
export const deleteFile = async ({id, userId}) => {
  try {
    const {data}=await axios.delete(`${File_url}/${id}`,
      {headers:{
        "x-user-id":String(userId)
      }}
    )

    return data
  } catch (error) {
    console.log(error)
    throw new Error(error)
  }
}

// get tree
export const getTree = async ({projectId, userId}) => {
  try {
    const {data}=await axios.get(`${File_url}/tree/${projectId}`,{
      headers:{
        "x-user-id":String(userId)
      }
    })

    return data
  } catch (error) {
    console.log(error)
    throw new Error(error)
  }
}

// get file
export const getFile = async ({id, userId}) => {
  try {
    const {data}=await axios.get(`${File_url}/${id}`,{
      headers:{
        "x-user-id":String(userId)
      }
    })

    return data
  } catch (error) {
    console.log(error)
    throw new Error(error)
  }
}
