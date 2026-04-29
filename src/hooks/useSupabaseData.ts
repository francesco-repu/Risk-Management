import { useState, useEffect } from 'react';
import {
  fetchAssets,
  fetchVulnerabilities,
  fetchThreats,
  fetchControls,
  fetchMatrix1Data,
  fetchMatrix2Data,
  fetchMatrix3Data,
} from '../services/dataService';
import { Asset, Vulnerability, Threat, Control, Matrix1Data, Matrix2Data, Matrix3Data } from '../app/App';

export function useSupabaseData() {
  const [assets, setAssets] = useState<Asset[]>([]);
  const [vulnerabilities, setVulnerabilities] = useState<Vulnerability[]>([]);
  const [threats, setThreats] = useState<Threat[]>([]);
  const [controls, setControls] = useState<Control[]>([]);
  const [matrix1Data, setMatrix1Data] = useState<Matrix1Data>({});
  const [matrix2Data, setMatrix2Data] = useState<Matrix2Data>({});
  const [matrix3Data, setMatrix3Data] = useState<Matrix3Data>({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Load all data from Supabase
  const loadAllData = async () => {
    try {
      setLoading(true);
      setError(null);

      const [
        assetsData,
        vulnerabilitiesData,
        threatsData,
        controlsData,
        matrix1,
        matrix2,
        matrix3,
      ] = await Promise.all([
        fetchAssets(),
        fetchVulnerabilities(),
        fetchThreats(),
        fetchControls(),
        fetchMatrix1Data(),
        fetchMatrix2Data(),
        fetchMatrix3Data(),
      ]);

      setAssets(assetsData);
      setVulnerabilities(vulnerabilitiesData);
      setThreats(threatsData);
      setControls(controlsData);
      setMatrix1Data(matrix1);
      setMatrix2Data(matrix2);
      setMatrix3Data(matrix3);
    } catch (err) {
      console.error('Error loading data:', err);
      setError('Failed to load data from database');
    } finally {
      setLoading(false);
    }
  };

  // Load data on mount
  useEffect(() => {
    loadAllData();
  }, []);

  return {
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
    refreshData: loadAllData,
  };
}
