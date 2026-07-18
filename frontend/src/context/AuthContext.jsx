import {
    createContext,
    useContext,
    useEffect,
    useState
} from "react";

import api from "../Services/api";

export const AuthContext = createContext();

export function AuthProvider({ children }) {

    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {

        const checkUser = async () => {

            const token = localStorage.getItem("token");

            if (!token) {

                setLoading(false);
                return;

            }

            try {

                const response = await api.get("/auth/me");

                setUser(response.data);

            }

            catch (err) {

                console.error("Auth check failed:", err);

                localStorage.removeItem("token");

                setUser(null);

            }

            finally {

                setLoading(false);

            }

        };

        checkUser();

    }, []);

    const login = async (token) => {

        localStorage.setItem("token", token);

        const response = await api.get("/auth/me");

        setUser(response.data);

    };

    const logout = () => {

        localStorage.removeItem("token");

        setUser(null);

    };

    return (

        <AuthContext.Provider
            value={{
                user,
                loading,
                login,
                logout,
                setUser
            }}
        >

            {children}

        </AuthContext.Provider>

    );

}

export function useAuth() {

    return useContext(AuthContext);

}