import { useState, useEffect } from "react";
import { Sidebar } from "./components/Sidebar";
import { Dashboard } from "./components/Dashboard";
import { AssetManagement } from "./components/AssetManagement";
import { VulnerabilityManagement } from "./components/VulnerabilityManagement";
import { ThreatManagement } from "./components/ThreatManagement";
import { ControlManagement } from "./components/ControlManagement";
import { Matrix1 } from "./components/Matrix1";
import { Matrix2 } from "./components/Matrix2";
import { Matrix3 } from "./components/Matrix3";
import { HasilAnalisis } from "./components/HasilAnalisis";
import { Login } from "./components/Login";
import { useSupabaseData } from "../hooks/useSupabaseData";

export interface Asset {
  id: string;
  nama: string;
  kategori: string;
  jenis: "Tangible" | "Intangible";
  nilai: number;
}

export interface Vulnerability {
  id: string;
  nama: string;
  assetIds: string[];
}

export interface Threat {
  id: string;
  nama: string;
  deskripsi?: string;
  kategori?: string;
}

export interface Control {
  id: string;
  nama: string;
  deskripsi?: string;
  jenis: "Preventive" | "Detective" | "Corrective";
}

export interface Matrix1Data {
  [vulnId: string]: {
    [assetId: string]: number;
  };
}

export interface Matrix2Data {
  [threatId: string]: {
    [vulnId: string]: number;
  };
}

export interface Matrix3Data {
  [controlId: string]: {
    [threatId: string]: number;
  };
}

export default function App() {
  const [currentPage, setCurrentPage] = useState("dashboard");

  // State untuk authentication
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [username, setUsername] = useState("");

  // Cek session saat pertama kali load
  useEffect(() => {
    const savedAuth = localStorage.getItem("rms_auth");
    const savedUsername = localStorage.getItem("rms_username");

    if (savedAuth === "true" && savedUsername) {
      setIsAuthenticated(true);
      setUsername(savedUsername);
    }
  }, []);

  // Load data dari Supabase
  const {
    assets,
    setAssets,
    vulnerabilities,
    setVulnerabilities,
    threats,
    setThreats,
    controls,
    setControls,
    matrix1Data,
    setMatrix1Data,
    matrix2Data,
    setMatrix2Data,
    matrix3Data,
    setMatrix3Data,
    loading,
    error,
    refreshData,
  } = useSupabaseData();

  // Handle login
  const handleLogin = (user: string) => {
    setIsAuthenticated(true);
    setUsername(user);
    localStorage.setItem("rms_auth", "true");
    localStorage.setItem("rms_username", user);
  };

  // Handle logout
  const handleLogout = () => {
    setIsAuthenticated(false);
    setUsername("");
    localStorage.removeItem("rms_auth");
    localStorage.removeItem("rms_username");
    setCurrentPage("dashboard");
  };

  // Jika belum login, tampilkan halaman login
  if (!isAuthenticated) {
    return <Login onLogin={handleLogin} />;
  }

  // Tampilkan loading state
  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Memuat data dari database...</p>
        </div>
      </div>
    );
  }

  // Tampilkan error jika ada
  if (error) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center p-6 bg-red-50 rounded-lg">
          <p className="text-red-600 font-semibold mb-2">Error</p>
          <p className="text-gray-600">{error}</p>
          <button
            onClick={refreshData}
            className="mt-4 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
          >
            Coba Lagi
          </button>
        </div>
      </div>
    );
  }

  const renderPage = () => {
    switch (currentPage) {
      case "dashboard":
        return (
          <Dashboard
            assets={assets}
            vulnerabilities={vulnerabilities}
            threats={threats}
            controls={controls}
            matrix1Data={matrix1Data}
            matrix2Data={matrix2Data}
            matrix3Data={matrix3Data}
          />
        );
      case "assets":
        return (
          <AssetManagement
            assets={assets}
            setAssets={setAssets}
            refreshData={refreshData}
          />
        );
      case "vulnerabilities":
        return (
          <VulnerabilityManagement
            vulnerabilities={vulnerabilities}
            setVulnerabilities={setVulnerabilities}
            assets={assets}
            refreshData={refreshData}
          />
        );
      case "threats":
        return (
          <ThreatManagement
            threats={threats}
            setThreats={setThreats}
            refreshData={refreshData}
          />
        );
      case "controls":
        return (
          <ControlManagement
            controls={controls}
            setControls={setControls}
            refreshData={refreshData}
          />
        );
      case "matrix1":
        return (
          <Matrix1
            assets={assets}
            vulnerabilities={vulnerabilities}
            matrix1Data={matrix1Data}
            setMatrix1Data={setMatrix1Data}
            refreshData={refreshData}
          />
        );
      case "matrix2":
        return (
          <Matrix2
            vulnerabilities={vulnerabilities}
            threats={threats}
            matrix1Data={matrix1Data}
            matrix2Data={matrix2Data}
            setMatrix2Data={setMatrix2Data}
            assets={assets}
            refreshData={refreshData}
          />
        );
      case "matrix3":
        return (
          <Matrix3
            threats={threats}
            controls={controls}
            matrix2Data={matrix2Data}
            matrix3Data={matrix3Data}
            setMatrix3Data={setMatrix3Data}
            vulnerabilities={vulnerabilities}
            matrix1Data={matrix1Data}
            assets={assets}
            refreshData={refreshData}
          />
        );
      case "hasil":
        return (
          <HasilAnalisis
            assets={assets}
            vulnerabilities={vulnerabilities}
            threats={threats}
            controls={controls}
            matrix1Data={matrix1Data}
            matrix2Data={matrix2Data}
            matrix3Data={matrix3Data}
          />
        );
      default:
        return (
          <Dashboard
            assets={assets}
            vulnerabilities={vulnerabilities}
            threats={threats}
            controls={controls}
            matrix1Data={matrix1Data}
            matrix2Data={matrix2Data}
            matrix3Data={matrix3Data}
          />
        );
    }
  };

  return (
    <div className="size-full flex bg-gray-50">
      <Sidebar
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        username={username}
        onLogout={handleLogout}
      />
      <div className="flex-1 overflow-auto">{renderPage()}</div>
    </div>
  );
}
