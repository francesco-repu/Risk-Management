import { Asset, Vulnerability, Matrix1Data } from '../App';
import { useState } from 'react';
import { saveMatrix1Data } from '../../services/dataService';
import { ConfirmActionDialog } from './ui/confirm-action-dialog';

interface Matrix1Props {
  assets: Asset[];
  vulnerabilities: Vulnerability[];
  matrix1Data: Matrix1Data;
  setMatrix1Data: (data: Matrix1Data) => void;
  refreshData: () => Promise<void>;
}

export function Matrix1({
  assets,
  vulnerabilities,
  matrix1Data,
  setMatrix1Data,
  refreshData,
}: Matrix1Props) {
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);
  const [confirmOpen, setConfirmOpen] = useState(false);

  const handleSave = async () => {
    if (!assets.length || !vulnerabilities.length) return;

    setSaving(true);
    setSaveError(null);
    try {
      const ok = await saveMatrix1Data(matrix1Data);
      if (!ok) {
        setSaveError('Gagal menyimpan Matrix 1 ke database');
        return;
      }
      await refreshData();
    } catch (err) {
      console.error('Error saving matrix1 data:', err);
      const message =
        err instanceof Error
          ? err.message
          : (err as any)?.message || 'Unknown error';
      setSaveError(`Terjadi kesalahan saat menyimpan Matrix 1: ${message}`);
    } finally {
      setSaving(false);
    }
  };

  const handleCellChange = (vulnId: string, assetId: string, value: string) => {
    const numValue = parseInt(value);
    if (isNaN(numValue) || numValue < 0 || numValue > 3) return;

    const newData = { ...matrix1Data };
    if (!newData[vulnId]) {
      newData[vulnId] = {};
    }
    newData[vulnId][assetId] = numValue;
    setMatrix1Data(newData);
  };

  const getCellValue = (vulnId: string, assetId: string): number => {
    return matrix1Data[vulnId]?.[assetId] || 0;
  };

  const calculateImpact = (vulnId: string): number => {
    let impact = 0;
    assets.forEach((asset) => {
      const cellValue = getCellValue(vulnId, asset.id);
      impact += cellValue * asset.nilai;
    });
    return impact;
  };

  const getTotalImpact = (): number => {
    return vulnerabilities.reduce((total, vuln) => total + calculateImpact(vuln.id), 0);
  };

  const getHighestImpactVuln = () => {
    let maxImpact = 0;
    let maxVuln = '';
    vulnerabilities.forEach((vuln) => {
      const impact = calculateImpact(vuln.id);
      if (impact > maxImpact) {
        maxImpact = impact;
        maxVuln = vuln.nama;
      }
    });
    return { nama: maxVuln, impact: maxImpact };
  };

  const canFillMatrix = assets.length > 0 && vulnerabilities.length > 0;
  const highestVuln = getHighestImpactVuln();

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">
          Matrix 1: Asset × Vulnerability
        </h1>
        <p className="text-gray-600">
          Penilaian dampak vulnerability terhadap asset
        </p>
      </div>

      {!canFillMatrix ? (
        <div className="bg-yellow-50 border border-yellow-200 text-yellow-800 px-6 py-4 rounded-lg">
          <p className="font-semibold mb-2">Tidak dapat mengisi matrix</p>
          <p className="text-sm">
            Pastikan Anda sudah menambahkan minimal 1 Asset dan 1 Vulnerability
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
                {saving ? 'Menyimpan...' : 'Simpan Matrix 1'}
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
                      Vulnerability \ Asset
                    </th>
                    {assets.map((asset) => (
                      <th
                        key={asset.id}
                        className="border border-gray-300 bg-blue-50 px-4 py-2 text-sm font-semibold"
                      >
                        <div>{asset.nama}</div>
                        <div className="text-xs font-normal text-gray-600">
                          Nilai: {asset.nilai.toLocaleString('id-ID')}
                        </div>
                      </th>
                    ))}
                    <th className="border border-gray-300 bg-green-100 px-4 py-2 text-sm font-semibold">
                      Impact
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {vulnerabilities.map((vuln) => {
                    const impact = calculateImpact(vuln.id);
                    const isHighest = impact > 0 && impact === highestVuln.impact;
                    return (
                      <tr key={vuln.id}>
                        <td className="border border-gray-300 bg-gray-50 px-4 py-2 font-semibold text-sm">
                          {vuln.nama}
                        </td>
                        {assets.map((asset) => (
                          <td key={asset.id} className="border border-gray-300 px-2 py-2">
                            <input
                              type="number"
                              min="0"
                              max="3"
                              value={getCellValue(vuln.id, asset.id)}
                              onChange={(e) =>
                                handleCellChange(vuln.id, asset.id, e.target.value)
                              }
                              className="w-full px-2 py-1 text-center border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                          </td>
                        ))}
                        <td
                          className={`border border-gray-300 px-4 py-2 text-center font-semibold ${
                            isHighest ? 'bg-green-200 text-green-900' : 'bg-green-50'
                          }`}
                        >
                          {impact.toLocaleString('id-ID')}
                        </td>
                      </tr>
                    );
                  })}
                  <tr>
                    <td
                      colSpan={assets.length + 1}
                      className="border border-gray-300 bg-gray-100 px-4 py-2 text-right font-bold text-sm"
                    >
                      Total Impact:
                    </td>
                    <td className="border border-gray-300 bg-green-100 px-4 py-2 text-center font-bold text-sm">
                      {getTotalImpact().toLocaleString('id-ID')}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-lg font-semibold mb-4 text-gray-800">
                Impact per Vulnerability
              </h3>
              <div className="space-y-2">
                {vulnerabilities.map((vuln) => {
                  const impact = calculateImpact(vuln.id);
                  return (
                    <div key={vuln.id} className="flex justify-between items-center">
                      <span className="text-sm text-gray-700">{vuln.nama}</span>
                      <span className="text-sm font-semibold text-gray-900">
                        {impact.toLocaleString('id-ID')}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-lg font-semibold mb-4 text-gray-800">Summary</h3>
              <div className="space-y-3">
                <div>
                  <p className="text-sm text-gray-600">Total Impact</p>
                  <p className="text-2xl font-bold text-blue-600">
                    {getTotalImpact().toLocaleString('id-ID')}
                  </p>
                </div>
                {highestVuln.impact > 0 && (
                  <div>
                    <p className="text-sm text-gray-600">Vulnerability Tertinggi</p>
                    <p className="text-lg font-semibold text-gray-900">{highestVuln.nama}</p>
                    <p className="text-sm text-gray-600">
                      Impact: {highestVuln.impact.toLocaleString('id-ID')}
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
        description="Apakah anda setuju menyimpan data Matrix 1 ke database?"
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
