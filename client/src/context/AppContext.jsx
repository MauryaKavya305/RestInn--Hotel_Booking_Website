import axios from "axios";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import { useNavigate } from "react-router-dom";
import { useUser, useAuth } from "@clerk/react";

axios.defaults.baseURL = import.meta.env.VITE_BACKEND_URL;

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const currency = import.meta.env.VITE_CURRENCY || "$";

  const navigate = useNavigate();

  const { user } = useUser();
  const { getToken } = useAuth();

  const [isOwner, setIsOwner] = useState(false);
  const [showHotelRegistration, setShowHotelRegistration] = useState(false);
  const [searchCities, setSearchCities] = useState([]);

  // Fetch logged-in user's data from backend
  const fetchUser = useCallback(async () => {
    if (!user) return;

    try {
      const token = await getToken();

      const { data } = await axios.get("/api/user", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (data.success) {
        setIsOwner(data.role === "hotelOwner");
        setSearchCities(data.searchCities || []);
      }
    } catch (error) {
      console.error("Failed to fetch user:", error);
    }
  }, [user, getToken]);

  // Fetch user whenever authentication state changes
  useEffect(() => {
    fetchUser();
  }, [fetchUser]);

  const value = {
    currency,
    navigate,
    axios,

    user,
    getToken,

    isOwner,
    setIsOwner,

    searchCities,
    setSearchCities,

    showHotelRegistration,
    setShowHotelRegistration,

    fetchUser,
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => useContext(AppContext);