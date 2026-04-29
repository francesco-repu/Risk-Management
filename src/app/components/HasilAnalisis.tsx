import { TrendingUp, AlertCircle, CheckCircle, Award } from 'lucide-react';
import { Asset, Vulnerability, Threat, Control, Matrix1Data, Matrix2Data, Matrix3Data } from '../App';

interface HasilAnalisisProps {
  assets: Asset[];
  vulnerabilities: Vulnerability[];
  threats: Threat[];
  controls: Control[];
  matrix1Data: Matrix1Data;
  matrix2Data: Matrix2Data;
  matrix3Data: Matrix3Data;
}

export function HasilAnalisis({
  assets,
  vulnerabilities,
  threats,
  controls,
  matrix1Data,
  matrix2Data,
  matrix3Data,
}: HasilAnalisisProps) {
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

  const getRankedControls = () => {
    return controls
      .map((control) => ({
        ...control,
        value: calculateControlValue(control.id),
      }))
      .sort((a, b) => b.value - a.value);
  };

  const top3Threats = getTop3Threats();
  const mostRiskyAsset = getMostRiskyAsset();
  const mostCriticalVuln = getMostCriticalVuln();
  const rankedControls = getRankedControls();

  const generateConclusion = () => {
    const conclusions = [];

    if (top3Threats.length > 0 && top3Threats[0].risk > 0) {
      conclusions.push(
        `Risiko terbesar berasal dari threat "${top3Threats[0].nama}" dengan nilai risk ${top3Threats[0].risk.toLocaleString('id-ID')}.`
      );
    }

    if (mostCriticalVuln && mostCriticalVuln.impact > 0) {
      conclusions.push(
        `Vulnerability paling kritis adalah "${mostCriticalVuln.nama}" dengan impact ${mostCriticalVuln.impact.toLocaleString('id-ID')}.`
      );
    }

    if (mostRiskyAsset && mostRiskyAsset.risk > 0) {
      conclusions.push(
        `Asset yang paling berisiko adalah "${mostRiskyAsset.nama}" dengan total risk exposure ${mostRiskyAsset.risk.toLocaleString('id-ID')}.`
      );
    }

    if (rankedControls.length > 0 && rankedControls[0].value > 0) {
      conclusions.push(
        `Control paling efektif untuk mengatasi threat adalah "${rankedControls[0].nama}" (${rankedControls[0].jenis}) dengan control value ${rankedControls[0].value.toLocaleString('id-ID')}.`
      );
    }

    if (conclusions.length === 0) {
      conclusions.push(
        'Belum ada data yang cukup untuk membuat kesimpulan. Silakan isi matrix terlebih dahulu.'
      );
    }

    return conclusions;
  };

  const conclusions = generateConclusion();

  return (
    <div className="p-8 max-w-7xl">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Hasil Analisis</h1>
        <p className="text-gray-600">Ringkasan lengkap analisis risk management RS Advent Manado</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center gap-3 mb-4">
            <TrendingUp className="text-red-500" size={28} />
            <h2 className="text-xl font-semibold text-gray-800">Top 3 Threat (Risiko Tertinggi)</h2>
          </div>

          {top3Threats.length === 0 || top3Threats.every((t) => t.risk === 0) ? (
            <p className="text-sm text-gray-500">Belum ada data threat atau matrix belum diisi</p>
          ) : (
            <div className="space-y-3">
              {top3Threats.map((threat, index) => (
                <div
                  key={threat.id}
                  className={`p-4 rounded-lg border-2 ${
                    index === 0
                      ? 'border-red-300 bg-red-50'
                      : index === 1
                      ? 'border-orange-300 bg-orange-50'
                      : 'border-yellow-300 bg-yellow-50'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <span
                        className={`text-2xl font-bold ${
                          index === 0
                            ? 'text-red-600'
                            : index === 1
                            ? 'text-orange-600'
                            : 'text-yellow-600'
                        }`}
                      >
                        #{index + 1}
                      </span>
                      <div>
                        <p className="font-bold text-gray-800">{threat.nama}</p>
                        {threat.kategori && (
                          <p className="text-xs text-gray-600">{threat.kategori}</p>
                        )}
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-gray-600">Risk</p>
                      <p className="text-xl font-bold text-red-600">
                        {threat.risk.toLocaleString('id-ID')}
                      </p>
                    </div>
                  </div>
                  {threat.deskripsi && (
                    <p className="text-sm text-gray-600 mt-2">{threat.deskripsi}</p>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="space-y-6">
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center gap-3 mb-4">
              <AlertCircle className="text-blue-500" size={28} />
              <h2 className="text-xl font-semibold text-gray-800">Asset Paling Berisiko</h2>
            </div>

            {mostRiskyAsset ? (
              <div className="p-4 bg-blue-50 rounded-lg border-2 border-blue-300">
                <p className="text-lg font-bold text-gray-800">{mostRiskyAsset.nama}</p>
                <div className="mt-2 space-y-1">
                  <p className="text-sm text-gray-600">
                    Kategori: <span className="font-semibold">{mostRiskyAsset.kategori}</span>
                  </p>
                  <p className="text-sm text-gray-600">
                    Nilai Asset:{' '}
                    <span className="font-semibold">
                      {mostRiskyAsset.nilai.toLocaleString('id-ID')}
                    </span>
                  </p>
                  <p className="text-sm text-gray-600">
                    Total Risk Exposure:{' '}
                    <span className="font-semibold text-red-600">
                      {mostRiskyAsset.risk.toLocaleString('id-ID')}
                    </span>
                  </p>
                </div>
              </div>
            ) : (
              <p className="text-sm text-gray-500">Belum ada data asset</p>
            )}
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center gap-3 mb-4">
              <AlertCircle className="text-yellow-500" size={28} />
              <h2 className="text-xl font-semibold text-gray-800">Vulnerability Paling Kritis</h2>
            </div>

            {mostCriticalVuln && mostCriticalVuln.impact > 0 ? (
              <div className="p-4 bg-yellow-50 rounded-lg border-2 border-yellow-300">
                <p className="text-lg font-bold text-gray-800">{mostCriticalVuln.nama}</p>
                <div className="mt-2">
                  <p className="text-sm text-gray-600">
                    Impact Value:{' '}
                    <span className="font-semibold text-yellow-600">
                      {mostCriticalVuln.impact.toLocaleString('id-ID')}
                    </span>
                  </p>
                </div>
              </div>
            ) : (
              <p className="text-sm text-gray-500">Belum ada data vulnerability atau matrix belum diisi</p>
            )}
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-md p-6 mb-8">
        <div className="flex items-center gap-3 mb-4">
          <Award className="text-purple-500" size={28} />
          <h2 className="text-xl font-semibold text-gray-800">Ranking Control Terbaik</h2>
        </div>

        {rankedControls.length === 0 || rankedControls.every((c) => c.value === 0) ? (
          <p className="text-sm text-gray-500">Belum ada data control atau matrix belum diisi</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Rank</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Control</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Jenis</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Deskripsi</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Control Value</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {rankedControls.map((control, index) => (
                  <tr
                    key={control.id}
                    className={`${
                      index === 0 && control.value > 0 ? 'bg-purple-50' : 'hover:bg-gray-50'
                    }`}
                  >
                    <td className="px-4 py-3 text-sm">
                      <span
                        className={`font-bold ${
                          index === 0 ? 'text-purple-600 text-lg' : 'text-gray-500'
                        }`}
                      >
                        #{index + 1}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-sm font-semibold text-gray-800">
                      {control.nama}
                    </td>
                    <td className="px-4 py-3 text-sm">
                      <span
                        className={`px-2 py-1 rounded-full text-xs ${
                          control.jenis === 'Preventive'
                            ? 'bg-green-100 text-green-800'
                            : control.jenis === 'Detective'
                            ? 'bg-blue-100 text-blue-800'
                            : 'bg-orange-100 text-orange-800'
                        }`}
                      >
                        {control.jenis}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-600">{control.deskripsi || '-'}</td>
                    <td className="px-4 py-3 text-sm font-bold text-purple-600">
                      {control.value.toLocaleString('id-ID')}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg shadow-md p-6">
        <div className="flex items-center gap-3 mb-4">
          <CheckCircle className="text-green-500" size={28} />
          <h2 className="text-xl font-semibold text-gray-800">Kesimpulan Otomatis</h2>
        </div>

        <div className="space-y-3">
          {conclusions.map((conclusion, index) => (
            <div key={index} className="flex items-start gap-3">
              <div className="mt-1">
                <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
              </div>
              <p className="text-gray-700">{conclusion}</p>
            </div>
          ))}
        </div>

        <div className="mt-6 p-4 bg-white rounded-lg border-l-4 border-blue-500">
          <p className="text-sm font-semibold text-gray-800 mb-2">Rekomendasi:</p>
          <ul className="text-sm text-gray-700 space-y-1 ml-4">
            <li>
              • Prioritaskan implementasi control dengan nilai tertinggi untuk mengatasi threat
            </li>
            <li>• Fokuskan proteksi pada asset dengan risk exposure tertinggi</li>
            <li>• Lakukan remediation pada vulnerability dengan impact terbesar</li>
            <li>• Review dan update matrix secara berkala sesuai perubahan kondisi</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
