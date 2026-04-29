import { Asset, Vulnerability, Threat, Matrix1Data, Matrix2Data } from '../App';
import { useState } from 'react';
import { saveMatrix2Data } from '../../services/dataService';
import { ConfirmActionDialog } from './ui/confirm-action-dialog';

interface Matrix2Props {
  vulnerabilities: Vulnerability[];
  threats: Threat[];
  matrix1Data: Matrix1Data;
  matrix2Data: Matrix2Data;
  setMatrix2Data: (data: Matrix2Data) => void;
  assets: Asset[];
  refreshData: () => Promise<void>;
}

export function Matrix2({
  vulnerabilities,
  threats,
  matrix1Data,
  matrix2Data,
  setMatrix2Data,
  assets,
  refreshData,
}: Matrix2Props) {
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);
  const [confirmOpen, setConfirmOpen] = useState(false);

  const handleSave = async () => {
    if (!vulnerabilities.length || !threats.length) return;

    setSaving(true);
    setSaveError(null);
    try {
      const ok = await saveMatrix2Data(matrix2Data);
      if (!ok) {
        setSaveError('Gagal menyimpan Matrix 2 ke database');
        return;
      }
      await refreshData();
    } catch (err) {
      console.error('Error saving matrix2 data:', err);
      const message =
        err instanceof Error
          ? err.message
          : (err as any)?.message || 'Unknown error';
      setSaveError(`Terjadi kesalahan saat menyimpan Matrix 2: ${message}`);
    } finally {
      setSaving(false);
    }
  };

  const handleCellChange = (threatId: string, vulnId: string, value: string) => {
    const numValue = parseInt(value);
    if (isNaN(numValue) || numValue < 0 || numValue > 3) return;

    const newData = { ...matrix2Data };
    if (!newData[threatId]) {
      newData[threatId] = {};
    }
    newData[threatId][vulnId] = numValue;
    setMatrix2Data(newData);
  };

  const getCellValue = (threatId: string, vulnId: string): number => {
    return matrix2Data[threatId]?.[vulnId] || 0;
  };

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
      const cellValue = getCellValue(threatId, vuln.id);
      const impact = calculateImpact(vuln.id);
      risk += cellValue * impact;
    });
    return risk;
  };

  const getTotalRisk = (): number => {
    return threats.reduce((total, threat) => total + calculateRisk(threat.id), 0);
  };

  const getRankedThreats = () => {
    return threats
      .map((threat) => ({
        ...threat,
        risk: calculateRisk(threat.id),
      }))
      .sort((a, b) => b.risk - a.risk);
  };

  const canFillMatrix = vulnerabilities.length > 0 && threats.length > 0;
  const rankedThreats = getRankedThreats();
  const highestRisk = rankedThreats.length > 0 ? rankedThreats[0].risk : 0;

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">
          Matrix 2: Vulnerability × Threat
        </h1>
        <p className="text-gray-600">
          Penilaian hubungan vulnerability dengan threat untuk menghitung risk
        </p>
      </div>

      {!canFillMatrix ? (
        <div className="bg-yellow-50 border border-yellow-200 text-yellow-800 px-6 py-4 rounded-lg">
          <p className="font-semibold mb-2">Tidak dapat mengisi matrix</p>
          <p className="text-sm">
            Pastikan Anda sudah menambahkan minimal 1 Vulnerability dan 1 Threat
          </p>
        </div>
      ) : (
        <>
          <div className="bg-white rounded-lg shadow-md p-6 mb-6">
            <div className="flex items-center justify-between mb-4">
              <div className="text-sm text-gray-600">
                <strong>Aksi:</strong> Simpan nilai matrix ke database
              </div>
              <button
                type="button"
                onClick={() => setConfirmOpen(true)}
                disabled={saving}
                className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:bg-blue-300"
              >
                {saving ? 'Menyimpan...' : 'Simpan Matrix 2'}
              </button>
            </div>
            {saveError && (
              <div className="mb-4 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
                {saveError}
              </div>
            )}
            <div className="mb-4 flex items-center gap-4">
              <div className="text-sm text-gray-600">
                <strong>Skala Penilaian:</strong> 0 = Not Relevant | 1 = Low | 2 = Medium | 3 = High
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr>
                    <th className="border border-gray-300 bg-blue-100 px-4 py-2 text-sm font-semibold">
                      Threat \ Vulnerability
                    </th>
                    {vulnerabilities.map((vuln) => (
                      <th
                        key={vuln.id}
                        className="border border-gray-300 bg-blue-50 px-4 py-2 text-sm font-semibold"
                      >
                        <div>{vuln.nama}</div>
                        <div className="text-xs font-normal text-gray-600">
                          Impact: {calculateImpact(vuln.id).toLocaleString('id-ID')}
                        </div>
                      </th>
                    ))}
                    <th className="border border-gray-300 bg-red-100 px-4 py-2 text-sm font-semibold">
                      Risk
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {threats.map((threat) => {
                    const risk = calculateRisk(threat.id);
                    const isHighest = risk > 0 && risk === highestRisk;
                    return (
                      <tr key={threat.id}>
                        <td className="border border-gray-300 bg-gray-50 px-4 py-2 font-semibold text-sm">
                          {threat.nama}
                        </td>
                        {vulnerabilities.map((vuln) => (
                          <td key={vuln.id} className="border border-gray-300 px-2 py-2">
                            <input
                              type="number"
                              min="0"
                              max="3"
                              value={getCellValue(threat.id, vuln.id)}
                              onChange={(e) =>
                                handleCellChange(threat.id, vuln.id, e.target.value)
                              }
                              className="w-full px-2 py-1 text-center border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                          </td>
                        ))}
                        <td
                          className={`border border-gray-300 px-4 py-2 text-center font-semibold ${
                            isHighest ? 'bg-red-200 text-red-900' : 'bg-red-50'
                          }`}
                        >
                          {risk.toLocaleString('id-ID')}
                        </td>
                      </tr>
                    );
                  })}
                  <tr>
                    <td
                      colSpan={vulnerabilities.length + 1}
                      className="border border-gray-300 bg-gray-100 px-4 py-2 text-right font-bold text-sm"
                    >
                      Total Risk:
                    </td>
                    <td className="border border-gray-300 bg-red-100 px-4 py-2 text-center font-bold text-sm">
                      {getTotalRisk().toLocaleString('id-ID')}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-lg font-semibold mb-4 text-gray-800">
                Ranking Threat (berdasarkan Risk)
              </h3>
              <div className="space-y-2">
                {rankedThreats.map((threat, index) => (
                  <div
                    key={threat.id}
                    className={`flex justify-between items-center p-2 rounded ${
                      index === 0 && threat.risk > 0 ? 'bg-red-50' : ''
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-semibold text-gray-500">#{index + 1}</span>
                      <span className="text-sm text-gray-700">{threat.nama}</span>
                    </div>
                    <span className="text-sm font-semibold text-gray-900">
                      {threat.risk.toLocaleString('id-ID')}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-lg font-semibold mb-4 text-gray-800">Summary</h3>
              <div className="space-y-3">
                <div>
                  <p className="text-sm text-gray-600">Total Risk</p>
                  <p className="text-2xl font-bold text-red-600">
                    {getTotalRisk().toLocaleString('id-ID')}
                  </p>
                </div>
                {rankedThreats.length > 0 && rankedThreats[0].risk > 0 && (
                  <div>
                    <p className="text-sm text-gray-600">Threat Tertinggi</p>
                    <p className="text-lg font-semibold text-gray-900">{rankedThreats[0].nama}</p>
                    <p className="text-sm text-gray-600">
                      Risk: {rankedThreats[0].risk.toLocaleString('id-ID')}
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </>
      )}
      <ConfirmActionDialog
        open={confirmOpen}
        onOpenChange={setConfirmOpen}
        title="Konfirmasi Simpan"
        description="Apakah anda setuju menyimpan data Matrix 2 ke database?"
        confirmText="Simpan"
        cancelText="Batal"
        confirmDisabled={saving}
        onConfirm={async () => {
          await handleSave();
        }}
      />
    </div>
  );
}
