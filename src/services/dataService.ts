import { supabase } from '../lib/supabase';
import { Asset, Vulnerability, Threat, Control, Matrix1Data, Matrix2Data, Matrix3Data } from '../app/App';

// ============================================
// ASSET SERVICES
// ============================================

export const fetchAssets = async (): Promise<Asset[]> => {
  const { data, error } = await supabase
    .from('assets')
    .select('*')
    .order('created_at', { ascending: true });

  if (error) {
    console.error('Error fetching assets:', error);
    return [];
  }

  return data || [];
};

export const addAsset = async (asset: Omit<Asset, 'id'>): Promise<Asset | null> => {
  const { data, error } = await supabase
    .from('assets')
    .insert([asset])
    .select()
    .single();

  if (error) {
    console.error('Error adding asset:', error);
    return null;
  }

  return data;
};

export const deleteAsset = async (id: string): Promise<boolean> => {
  const { error } = await supabase
    .from('assets')
    .delete()
    .eq('id', id);

  if (error) {
    console.error('Error deleting asset:', error);
    return false;
  }

  return true;
};

// ============================================
// VULNERABILITY SERVICES
// ============================================

export const fetchVulnerabilities = async (): Promise<Vulnerability[]> => {
  const { data, error } = await supabase
    .from('vulnerabilities')
    .select(`
      *,
      vulnerability_assets (
        asset_id
      )
    `)
    .order('created_at', { ascending: true });

  if (error) {
    console.error('Error fetching vulnerabilities:', error);
    return [];
  }

  return (data || []).map((vuln: any) => ({
    id: vuln.id,
    nama: vuln.nama,
    assetIds: vuln.vulnerability_assets.map((va: any) => va.asset_id),
  }));
};

export const addVulnerability = async (
  nama: string,
  assetIds: string[]
): Promise<Vulnerability | null> => {
  // Insert vulnerability
  const { data: vuln, error: vulnError } = await supabase
    .from('vulnerabilities')
    .insert([{ nama }])
    .select()
    .single();

  if (vulnError) {
    console.error('Error adding vulnerability:', vulnError);
    return null;
  }

  // Insert relationships
  if (assetIds.length > 0) {
    const relationships = assetIds.map((assetId) => ({
      vulnerability_id: vuln.id,
      asset_id: assetId,
    }));

    const { error: relError } = await supabase
      .from('vulnerability_assets')
      .insert(relationships);

    if (relError) {
      console.error('Error adding vulnerability relationships:', relError);
    }
  }

  return {
    id: vuln.id,
    nama: vuln.nama,
    assetIds,
  };
};

export const deleteVulnerability = async (id: string): Promise<boolean> => {
  const { error } = await supabase
    .from('vulnerabilities')
    .delete()
    .eq('id', id);

  if (error) {
    console.error('Error deleting vulnerability:', error);
    return false;
  }

  return true;
};

// ============================================
// THREAT SERVICES
// ============================================

export const fetchThreats = async (): Promise<Threat[]> => {
  const { data, error } = await supabase
    .from('threats')
    .select('*')
    .order('created_at', { ascending: true });

  if (error) {
    console.error('Error fetching threats:', error);
    return [];
  }

  return data || [];
};

export const addThreat = async (threat: Omit<Threat, 'id'>): Promise<Threat | null> => {
  const { data, error } = await supabase
    .from('threats')
    .insert([threat])
    .select()
    .single();

  if (error) {
    console.error('Error adding threat:', error);
    return null;
  }

  return data;
};

export const deleteThreat = async (id: string): Promise<boolean> => {
  const { error } = await supabase
    .from('threats')
    .delete()
    .eq('id', id);

  if (error) {
    console.error('Error deleting threat:', error);
    return false;
  }

  return true;
};

// ============================================
// CONTROL SERVICES
// ============================================

export const fetchControls = async (): Promise<Control[]> => {
  const { data, error } = await supabase
    .from('controls')
    .select('*')
    .order('created_at', { ascending: true});

  if (error) {
    console.error('Error fetching controls:', error);
    return [];
  }

  return data || [];
};

export const addControl = async (control: Omit<Control, 'id'>): Promise<Control | null> => {
  const { data, error } = await supabase
    .from('controls')
    .insert([control])
    .select()
    .single();

  if (error) {
    console.error('Error adding control:', error);
    return null;
  }

  return data;
};

export const deleteControl = async (id: string): Promise<boolean> => {
  const { error } = await supabase
    .from('controls')
    .delete()
    .eq('id', id);

  if (error) {
    console.error('Error deleting control:', error);
    return false;
  }

  return true;
};

// ============================================
// MATRIX 1 SERVICES
// ============================================

export const fetchMatrix1Data = async (): Promise<Matrix1Data> => {
  const { data, error } = await supabase
    .from('matrix1_data')
    .select('*');

  if (error) {
    console.error('Error fetching matrix1 data:', error);
    return {};
  }

  const matrix: Matrix1Data = {};
  (data || []).forEach((row: any) => {
    if (!matrix[row.vulnerability_id]) {
      matrix[row.vulnerability_id] = {};
    }
    matrix[row.vulnerability_id][row.asset_id] = row.value;
  });

  return matrix;
};

export const saveMatrix1Data = async (matrix: Matrix1Data): Promise<boolean> => {
  // Delete all existing data
  await supabase.from('matrix1_data').delete().neq('value', -1);

  // Insert new data
  const rows: any[] = [];
  Object.keys(matrix).forEach((vulnId) => {
    Object.keys(matrix[vulnId]).forEach((assetId) => {
      rows.push({
        vulnerability_id: vulnId,
        asset_id: assetId,
        value: matrix[vulnId][assetId],
      });
    });
  });

  if (rows.length > 0) {
    const { error } = await supabase.from('matrix1_data').insert(rows);

    if (error) {
      console.error('Error saving matrix1 data:', error);
      return false;
    }
  }

  return true;
};

// ============================================
// MATRIX 2 SERVICES
// ============================================

export const fetchMatrix2Data = async (): Promise<Matrix2Data> => {
  const { data, error } = await supabase
    .from('matrix2_data')
    .select('*');

  if (error) {
    console.error('Error fetching matrix2 data:', error);
    return {};
  }

  const matrix: Matrix2Data = {};
  (data || []).forEach((row: any) => {
    if (!matrix[row.threat_id]) {
      matrix[row.threat_id] = {};
    }
    matrix[row.threat_id][row.vulnerability_id] = row.value;
  });

  return matrix;
};

export const saveMatrix2Data = async (matrix: Matrix2Data): Promise<boolean> => {
  await supabase.from('matrix2_data').delete().neq('value', -1);

  const rows: any[] = [];
  Object.keys(matrix).forEach((threatId) => {
    Object.keys(matrix[threatId]).forEach((vulnId) => {
      rows.push({
        threat_id: threatId,
        vulnerability_id: vulnId,
        value: matrix[threatId][vulnId],
      });
    });
  });

  if (rows.length > 0) {
    const { error } = await supabase.from('matrix2_data').insert(rows);

    if (error) {
      console.error('Error saving matrix2 data:', error);
      return false;
    }
  }

  return true;
};

// ============================================
// MATRIX 3 SERVICES
// ============================================

export const fetchMatrix3Data = async (): Promise<Matrix3Data> => {
  const { data, error } = await supabase
    .from('matrix3_data')
    .select('*');

  if (error) {
    console.error('Error fetching matrix3 data:', error);
    return {};
  }

  const matrix: Matrix3Data = {};
  (data || []).forEach((row: any) => {
    if (!matrix[row.control_id]) {
      matrix[row.control_id] = {};
    }
    matrix[row.control_id][row.threat_id] = row.value;
  });

  return matrix;
};

export const saveMatrix3Data = async (matrix: Matrix3Data): Promise<boolean> => {
  await supabase.from('matrix3_data').delete().neq('value', -1);

  const rows: any[] = [];
  Object.keys(matrix).forEach((controlId) => {
    Object.keys(matrix[controlId]).forEach((threatId) => {
      rows.push({
        control_id: controlId,
        threat_id: threatId,
        value: matrix[controlId][threatId],
      });
    });
  });

  if (rows.length > 0) {
    const { error } = await supabase.from('matrix3_data').insert(rows);

    if (error) {
      console.error('Error saving matrix3 data:', error);
      return false;
    }
  }

  return true;
};
