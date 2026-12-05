import axios from "axios";

/*****************************************
 *
 * AXIOS CLIENT
 *
 *****************************************/

const rawBaseUrl =
    import.meta.env.VITE_API_BASE_URL ||
    import.meta.env.VITE_API_URL ||
    "http://127.0.0.1:8000";

const apiClient = axios.create({
    baseURL: rawBaseUrl.replace(/\/+$/, ""),
});

/*****************************************
 *
 * ATTACH JWT TOKEN
 *
 *****************************************/

apiClient.interceptors.request.use((config) => {

    const token = localStorage.getItem("token");

    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }

    return config;

});

/*****************************************
 *
 * RESUME
 *
 *****************************************/

export const uploadResume = async (file) => {

    const formData = new FormData();

    formData.append("file", file);

    const response = await apiClient.post(
        "/resume/upload",
        formData
    );

    return response.data;

};

export const parseResume = async () => {

    const response = await apiClient.get(
        "/resume/parse"
    );

    return response.data;

};

export const getResumeSkills = async () => {

    const response = await apiClient.get(
        "/resume/skills"
    );

    return response.data;

};

/*****************************************
 *
 * MATCHING
 *
 *****************************************/

export const matchResume = async (jobDescription) => {

    const response = await apiClient.post(
        "/matching/match",
        {
            job_description: jobDescription
        }
    );

    return response.data;

};

/*****************************************
 *
 * CANDIDATES
 *
 *****************************************/

export const getCandidates = async () => {

    const response = await apiClient.get(
        "/candidates/"
    );

    return response.data;

};

export const getCandidateById = async (id) => {

    const response = await apiClient.get(
        `/candidates/${id}`
    );

    return response.data;

};

export const deleteCandidate = async (id) => {

    const response = await apiClient.delete(
        `/candidates/${id}`
    );

    return response.data;

};

export const getTopCandidates = async (limit) => {

    const response = await apiClient.get(
        `/candidates/top/${limit}`
    );

    return response.data;

};

export const searchCandidatesBySkill = async (skill) => {

    const response = await apiClient.get(
        `/candidates/search/${skill}`
    );

    return response.data;

};

export const getCandidateStats = async () => {

    const response = await apiClient.get(
        "/candidates/stats"
    );

    return response.data;

};

/*****************************************
 *
 * BACKWARD COMPATIBILITY
 *
 *****************************************/

// These aliases keep older components working
export const getUploadedResumeSkills = getResumeSkills;
export const getUploadedResumeParse = parseResume;

/*****************************************
 *
 * EXPORT
 *
 *****************************************/

export default apiClient;