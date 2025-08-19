// src/context/AppContext.jsx
import React, { createContext, useState, useEffect } from "react";
import { fetchSiteConfig } from "../services/siteConfigService";

export const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [siteConfig, setSiteConfig] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadSiteConfig() {
      const data = await fetchSiteConfig();
      setSiteConfig(data);
      setLoading(false);
    }
    loadSiteConfig();
  }, []);

  if (loading) return <div className="text-center mt-20">Loading site data...</div>;

  return (
    <AppContext.Provider value={{ siteConfig }}>
      {children}
    </AppContext.Provider>
  );
};

