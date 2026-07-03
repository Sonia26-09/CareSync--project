import axios from "axios";

const API = axios.create({
  baseURL: import.meta.env.VITE_BASEURL,
});

API.interceptors.request.use(
  (config) => {
    console.log("Interceptor Called");

    try {
      const localData = localStorage.getItem("appData");
      console.log("LocalData:", localData);

      if (localData) {
        const appData = JSON.parse(localData);
        console.log("AppData:", appData);
        console.log("Token:", appData?.token);

        if (appData?.token) {
          config.headers.Authorization = `Bearer ${appData.token}`;
        }
      }

      console.log("Authorization:", config.headers.Authorization);
    } catch (error) {
      console.log(error);
    }

    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export default API;