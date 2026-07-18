// import axios from "axios";

// const api = axios.create({
//     baseURL: "http://127.0.0.1:8000"
// });

// api.interceptors.request.use((config) => {

//     const token = localStorage.getItem("token");

//     if (token) {
//         config.headers.Authorization = `Bearer ${token}`;
//     }

//     return config;
// });

// export default api;



import axios from "axios";

const api = axios.create({
    baseURL: "http://127.0.0.1:8000",
});

api.interceptors.request.use((config) => {

    const token = localStorage.getItem("token");

    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }

    return config;

});

/* ==========================
   Authentication
========================== */

export const login = async (email, password) => {

    const response = await api.post("/auth/login", {
        email,
        password,
    });

    return response.data;
};

/* ==========================
   Resume
========================== */

export const uploadResume = async (file) => {

    const formData = new FormData();

    formData.append("file", file);

    const response = await api.post(
        "/resume/upload",
        formData,
        {
            headers: {
                "Content-Type": "multipart/form-data",
            },
        }
    );

    return response.data;
};

export const parseResume = async () => {

    const response = await api.get("/resume/parse");

    return response.data;
};

export const getResumeSkills = async () => {

    const response = await api.get("/resume/skills");

    return response.data;
};

/* ==========================
   Matching
========================== */

export const matchResume = async (jobDescription) => {

    const response = await api.post("/matching/match", {
        job_description: jobDescription,
    });

    return response.data;
};

/* ==========================
   Candidates
========================== */

export const getCandidates = async () => {

    const response = await api.get("/candidates");

    return response.data;
};

export const getCandidateById = async (id) => {

    const response = await api.get(`/candidates/${id}`);

    return response.data;
};

export const deleteCandidate = async (id) => {

    const response = await api.delete(`/candidates/${id}`);

    return response.data;
};

export const getCandidateStats = async () => {

    const response = await api.get("/candidates/stats");

    return response.data;
};

export default api;