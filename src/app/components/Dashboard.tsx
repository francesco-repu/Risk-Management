import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { Database, AlertTriangle, Shield, Target } from 'lucide-react';
import { Asset, Vulnerability, Threat, Control, Matrix1Data, Matrix2Data, Matrix3Data } from '../App';

interface DashboardProps {
  assets: Asset[];
  vulnerabilities: Vulnerability[];
  threats: Threat[];
  controls: Control[];
  matrix1Data: Matrix1Data;
  matrix2Data: Matrix2Data;
  matrix3Data: Matrix3Data;
}

export function Dashboard({
  assets,
  vulnerabilities,
  threats,
  controls,
  matrix1Data,
  matrix2Data,
  matrix3Data,
}: DashboardProps) {
  const calculateImpact = (vulnId: string): number => {
    let impact = 0;
    assets.forEach((asset) => {
      const cellValue = matrix1Data[vulnId]?.[asset.id] || 0;
      impact += cellValue * asset.nilai;
    });
    return impact;
  };

  const calculateRisk = (threatId: string): number => {
    let risk = 0;
    vulnerabilities.forEach((vuln) => {
      const cellValue = matrix2Data[threatId]?.[vuln.id] || 0;
      const impact = calculateImpact(vuln.id);
      risk += cellValue * impact;
    });
    return risk;
  };

  const calculateControlValue = (controlId: string): number => {
    let value = 0;
    threats.forEach((threat) => {
      const cellValue = matrix3Data[controlId]?.[threat.id] || 0;
      const risk = calculateRisk(threat.id);
      value += cellValue * risk;
    });
    return value;
  };

  const getTotalImpact = () => {
    return vulnerabilities.reduce((total, vuln) => total + calculateImpact(vuln.id), 0);
  };

  const getTotalRisk = () => {
    return threats.reduce((total, threat) => total + calculateRisk(threat.id), 0);
  };

  const getTotalControlValue = () => {
    return controls.reduce((total, control) => total + calculateControlValue(control.id), 0);
  };

  const getTop3Threats = () => {
    return threats
      .map((threat) => ({
        ...threat,
        risk: calculateRisk(threat.id),
      }))
      .sort((a, b) => b.risk - a.risk)
      .slice(0, 3);
  };

  const getMostRiskyAsset = () => {
    const assetRisks = assets.map((asset) => {
      let totalRisk = 0;
      vulnerabilities.forEach((vuln) => {
        const vulnValue = matrix1Data[vuln.id]?.[asset.id] || 0;
        if (vulnValue > 0) {
          const impact = calculateImpact(vuln.id);
          totalRisk += impact;
        }
      });
      return { ...asset, risk: totalRisk };
    });
    return assetRisks.sort((a, b) => b.risk - a.risk)[0];
  };

  const getMostCriticalVuln = () => {
    const vulnImpacts = vulnerabilities.map((vuln) => ({
      ...vuln,
      impact: calculateImpact(vuln.id),
    }));
    return vulnImpacts.sort((a, b) => b.impact - a.impact)[0];
  };

  const getMostEffectiveControl = () => {
    const controlValues = controls.map((control) => ({
      ...control,
      value: calculateControlValue(control.id),
    }));
    return controlValues.sort((a, b) => b.value - a.value)[0];
  };

  const getTangibleAssets = () => {
    return assets.filter((asset) => asset.jenis === 'Tangible');
  };

  const getIntangibleAssets = () => {
    return assets.filter((asset) => asset.jenis === 'Intangible');
  };

  const getTotalTangibleValue = () => {
    return getTangibleAssets().reduce((total, asset) => total + asset.nilai, 0);
  };

  const getTotalIntangibleValue = () => {
    return getIntangibleAssets().reduce((total, asset) => total + asset.nilai, 0);
  };

  const top3Threats = getTop3Threats();
  const mostRiskyAsset = getMostRiskyAsset();
  const mostCriticalVuln = getMostCriticalVuln();
  const mostEffectiveControl = getMostEffectiveControl();

  const threatChartData = threats.map((threat) => ({
    name: threat.nama.length > 15 ? threat.nama.substring(0, 15) + '...' : threat.nama,
    risk: calculateRisk(threat.id),
  }));

  const controlChartData = controls.slice(0, 10).map((control) => ({
    name: control.nama.length > 15 ? control.nama.substring(0, 15) + '...' : control.nama,
    value: calculateControlValue(control.id),
  }));

  const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899', '#06b6d4'];

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Dashboard</h1>
        <p className="text-gray-600">RS Advent Manado - Risk Management System</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-sm text-gray-600">Total Asset</h3>
            <Database className="text-blue-500" size={24} />
          </div>
          <p className="text-3xl font-bold text-gray-800">{assets.length}</p>
          <div className="mt-3 pt-3 border-t border-gray-200 space-y-1">
            <div className="flex items-center justify-between text-xs">
              <span className="text-gray-600">Tangible:</span>
              <span className="font-semibold text-blue-600">{getTangibleAssets().length}</span>
            </div>
            <div className="flex items-center justify-between text-xs">
              <span className="text-gray-600">Intangible:</span>
              <span className="font-semibold text-purple-600">{getIntangibleAssets().length}</span>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-sm text-gray-600">Jumlah Vulnerability</h3>
            <AlertTriangle className="text-yellow-500" size={24} />
          </div>
          <p className="text-3xl font-bold text-gray-800">{vulnerabilities.length}</p>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-sm text-gray-600">Jumlah Threat</h3>
            <Shield className="text-red-500" size={24} />
          </div>
          <p className="text-3xl font-bold text-gray-800">{threats.length}</p>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-sm text-gray-600">Jumlah Control</h3>
            <Target className="text-green-500" size={24} />
          </div>
          <p className="text-3xl font-bold text-gray-800">{controls.length}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-lg font-semibold mb-4 text-gray-800">Breakdown Asset Berdasarkan Jenis</h3>
          <div className="space-y-4">
            <div className="p-4 bg-blue-50 rounded-lg border-l-4 border-blue-500">
              <div className="flex items-center justify-between mb-2">
                <h4 className="font-semibold text-blue-900">Tangible Asset (Berwujud)</h4>
                <span className="text-sm font-semibold text-blue-600">
                  {getTangibleAssets().length} asset
                </span>
              </div>
              <p className="text-2xl font-bold text-blue-600">
                {getTotalTangibleValue().toLocaleString('id-ID')}
              </p>
              <p className="text-xs text-blue-700 mt-1">Total Nilai Asset Tangible</p>
            </div>

            <div className="p-4 bg-purple-50 rounded-lg border-l-4 border-purple-500">
              <div className="flex items-center justify-between mb-2">
                <h4 className="font-semibold text-purple-900">Intangible Asset (Tidak Berwujud)</h4>
                <span className="text-sm font-semibold text-purple-600">
                  {getIntangibleAssets().length} asset
                </span>
              </div>
              <p className="text-2xl font-bold text-purple-600">
                {getTotalIntangibleValue().toLocaleString('id-ID')}
              </p>
              <p className="text-xs text-purple-700 mt-1">Total Nilai Asset Intangible</p>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-lg font-semibold mb-2 text-gray-800">Total Impact</h3>
            <p className="text-sm text-gray-600 mb-2">Matrix 1 (Asset × Vulnerability)</p>
            <p className="text-3xl font-bold text-green-600">{getTotalImpact().toLocaleString('id-ID')}</p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="bg-white rounded-lg shadow-md p-4">
              <h3 className="text-sm font-semibold mb-1 text-gray-800">Total Risk</h3>
              <p className="text-xs text-gray-600 mb-2">Matrix 2</p>
              <p className="text-xl font-bold text-red-600">{getTotalRisk().toLocaleString('id-ID')}</p>
            </div>

            <div className="bg-white rounded-lg shadow-md p-4">
              <h3 className="text-sm font-semibold mb-1 text-gray-800">Control Value</h3>
              <p className="text-xs text-gray-600 mb-2">Matrix 3</p>
              <p className="text-xl font-bold text-purple-600">
                {getTotalControlValue().toLocaleString('id-ID')}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-lg font-semibold mb-4 text-gray-800">Top 3 Threat (Risk Tertinggi)</h3>
          {top3Threats.length === 0 || top3Threats.every((t) => t.risk === 0) ? (
            <p className="text-sm text-gray-500">Belum ada data threat atau matrix belum diisi</p>
          ) : (
            <div className="space-y-3">
              {top3Threats.map((threat, index) => (
                <div key={threat.id} className="flex items-center justify-between p-3 bg-gray-50 rounded">
                  <div className="flex items-center gap-3">
                    <span className="text-lg font-bold text-gray-400">#{index + 1}</span>
                    <div>
                      <p className="font-semibold text-gray-800">{threat.nama}</p>
                      {threat.kategori && (
                        <p className="text-xs text-gray-500">{threat.kategori}</p>
                      )}
                    </div>
                  </div>
                  <span className="text-lg font-bold text-red-600">
                    {threat.risk.toLocaleString('id-ID')}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-lg font-semibold mb-4 text-gray-800">Analisis Singkat</h3>
          <div className="space-y-3">
            {mostRiskyAsset && (
              <div className="p-3 bg-blue-50 rounded">
                <p className="text-sm text-gray-600">Asset Paling Berisiko</p>
                <p className="font-semibold text-gray-800">{mostRiskyAsset.nama}</p>
              </div>
            )}
            {mostCriticalVuln && mostCriticalVuln.impact > 0 && (
              <div className="p-3 bg-yellow-50 rounded">
                <p className="text-sm text-gray-600">Vulnerability Paling Kritis</p>
                <p className="font-semibold text-gray-800">{mostCriticalVuln.nama}</p>
                <p className="text-sm text-gray-500">
                  Impact: {mostCriticalVuln.impact.toLocaleString('id-ID')}
                </p>
              </div>
            )}
            {mostEffectiveControl && mostEffectiveControl.value > 0 && (
              <div className="p-3 bg-green-50 rounded">
                <p className="text-sm text-gray-600">Control Paling Efektif</p>
                <p className="font-semibold text-gray-800">{mostEffectiveControl.nama}</p>
                <p className="text-sm text-gray-500">
                  Value: {mostEffectiveControl.value.toLocaleString('id-ID')}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-lg font-semibold mb-4 text-gray-800">Risk per Threat</h3>
          {threatChartData.length === 0 || threatChartData.every((d) => d.risk === 0) ? (
            <p className="text-sm text-gray-500">Belum ada data untuk ditampilkan</p>
          ) : (
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={threatChartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" angle={-45} textAnchor="end" height={100} fontSize={12} />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="risk" fill="#ef4444" name="Risk" />
              </BarChart>
            </ResponsiveContainer>
          )}
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-lg font-semibold mb-4 text-gray-800">Control Value</h3>
          {controlChartData.length === 0 || controlChartData.every((d) => d.value === 0) ? (
            <p className="text-sm text-gray-500">Belum ada data untuk ditampilkan</p>
          ) : (
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={controlChartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" angle={-45} textAnchor="end" height={100} fontSize={12} />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="value" fill="#8b5cf6" name="Control Value" />
              </BarChart>
            </ResponsiveContainer>
          )}
        </div>
      </div>
    </div>
  );
}
