import {
  Asset,
  Vulnerability,
  Threat,
  Control,
  Matrix1Data,
  Matrix2Data,
  Matrix3Data,
} from '../App';
import { useState } from 'react';
import { saveMatrix3Data } from '../../services/dataService';
import { ConfirmActionDialog } from './ui/confirm-action-dialog';

interface Matrix3Props {
  threats: Threat[];
  controls: Control[];
  matrix2Data: Matrix2Data;
  matrix3Data: Matrix3Data;
  setMatrix3Data: (data: Matrix3Data) => void;
  vulnerabilities: Vulnerability[];
  matrix1Data: Matrix1Data;
  assets: Asset[];
  refreshData: () => Promise<void>;
}

export function Matrix3({
  threats,
  controls,
  matrix2Data,
  matrix3Data,
  setMatrix3Data,
  vulnerabilities,
  matrix1Data,
  assets,
  refreshData,
}: Matrix3Props) {
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);
  const [confirmOpen, setConfirmOpen] = useState(false);

  const handleSave = async () => {
    if (!threats.length || !controls.length) return;

    setSaving(true);
    setSaveError(null);
    try {
      const ok = await saveMatrix3Data(matrix3Data);
      if (!ok) {
        setSaveError('Gagal menyimpan Matrix 3 ke database');
        return;
      }
      await refreshData();
    } catch (err) {
      console.error('Error saving matrix3 data:', err);
      const message =
        err instanceof Error
          ? err.message
          : (err as any)?.message || 'Unknown error';
      setSaveError(`Terjadi kesalahan saat menyimpan Matrix 3: ${message}`);
    } finally {
      setSaving(false);
    }
  };

  const handleCellChange = (controlId: string, threatId: string, value: string) => {
    const numValue = parseInt(value);
    if (isNaN(numValue) || numValue < 0 || numValue > 3) return;

    const newData = { ...matrix3Data };
    if (!newData[controlId]) {
      newData[controlId] = {};
    }
    newData[controlId][threatId] = numValue;
    setMatrix3Data(newData);
  };

  const getCellValue = (controlId: string, threatId: string): number => {
    return matrix3Data[controlId]?.[threatId] || 0;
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
      const cellValue = matrix2Data[threatId]?.[vuln.id] || 0;
      const impact = calculateImpact(vuln.id);
      risk += cellValue * impact;
    });
    return risk;
  };

  const calculateControlValue = (controlId: string): number => {
    let value = 0;
    threats.forEach((threat) => {
      const cellValue = getCellValue(controlId, threat.id);
      const risk = calculateRisk(threat.id);
      value += cellValue * risk;
    });
    return value;
  };

  const getTotalControlValue = (): number => {
    return controls.reduce((total, control) => total + calculateControlValue(control.id), 0);
  };

  const getRankedControls = () => {
    return controls
      .map((control) => ({
        ...control,
        value: calculateControlValue(control.id),
      }))
      .sort((a, b) => b.value - a.value);
  };

  const canFillMatrix = threats.length > 0 && controls.length > 0;
  const rankedControls = getRankedControls();
  const highestValue = rankedControls.length > 0 ? rankedControls[0].value : 0;

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">
          Matrix 3: Threat × Control
        </h1>
        <p className="text-gray-600">
          Penilaian efektivitas control terhadap threat untuk menghitung control value
        </p>
      </div>

      {!canFillMatrix ? (
        <div className="bg-yellow-50 border border-yellow-200 text-yellow-800 px-6 py-4 rounded-lg">
          <p className="font-semibold mb-2">Tidak dapat mengisi matrix</p>
          <p className="text-sm">
            Pastikan Anda sudah menambahkan minimal 1 Threat dan 1 Control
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
                {saving ? 'Menyimpan...' : 'Simpan Matrix 3'}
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
                      Control \ Threat
                    </th>
                    {threats.map((threat) => (
                      <th
                        key={threat.id}
                        className="border border-gray-300 bg-blue-50 px-4 py-2 text-sm font-semibold"
                      >
                        <div>{threat.nama}</div>
                        <div className="text-xs font-normal text-gray-600">
                          Risk: {calculateRisk(threat.id).toLocaleString('id-ID')}
                        </div>
                      </th>
                    ))}
                    <th className="border border-gray-300 bg-purple-100 px-4 py-2 text-sm font-semibold">
                      Control Value
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {controls.map((control) => {
                    const controlValue = calculateControlValue(control.id);
                    const isHighest = controlValue > 0 && controlValue === highestValue;
                    return (
                      <tr key={control.id}>
                        <td className="border border-gray-300 bg-gray-50 px-4 py-2 font-semibold text-sm">
                          <div>{control.nama}</div>
                          <div className="text-xs font-normal text-gray-600">
                            ({control.jenis})
                          </div>
                        </td>
                        {threats.map((threat) => (
                          <td key={threat.id} className="border border-gray-300 px-2 py-2">
                            <input
                              type="number"
                              min="0"
                              max="3"
                              value={getCellValue(control.id, threat.id)}
                              onChange={(e) =>
                                handleCellChange(control.id, threat.id, e.target.value)
                              }
                              className="w-full px-2 py-1 text-center border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                          </td>
                        ))}
                        <td
                          className={`border border-gray-300 px-4 py-2 text-center font-semibold ${
                            isHighest ? 'bg-purple-200 text-purple-900' : 'bg-purple-50'
                          }`}
                        >
                          {controlValue.toLocaleString('id-ID')}
                        </td>
                      </tr>
                    );
                  })}
                  <tr>
                    <td
                      colSpan={threats.length + 1}
                      className="border border-gray-300 bg-gray-100 px-4 py-2 text-right font-bold text-sm"
                    >
                      Total Control Value:
                    </td>
                    <td className="border border-gray-300 bg-purple-100 px-4 py-2 text-center font-bold text-sm">
                      {getTotalControlValue().toLocaleString('id-ID')}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-lg font-semibold mb-4 text-gray-800">
                Ranking Control (berdasarkan Value)
              </h3>
              <div className="space-y-2">
                {rankedControls.map((control, index) => (
                  <div
                    key={control.id}
                    className={`flex justify-between items-center p-2 rounded ${
                      index === 0 && control.value > 0 ? 'bg-purple-50' : ''
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-semibold text-gray-500">#{index + 1}</span>
                      <div>
                        <div className="text-sm text-gray-700">{control.nama}</div>
                        <div className="text-xs text-gray-500">({control.jenis})</div>
                      </div>
                    </div>
                    <span className="text-sm font-semibold text-gray-900">
                      {control.value.toLocaleString('id-ID')}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-lg font-semibold mb-4 text-gray-800">Summary</h3>
              <div className="space-y-3">
                <div>
                  <p className="text-sm text-gray-600">Total Control Value</p>
                  <p className="text-2xl font-bold text-purple-600">
                    {getTotalControlValue().toLocaleString('id-ID')}
                  </p>
                </div>
                {rankedControls.length > 0 && rankedControls[0].value > 0 && (
                  <div>
                    <p className="text-sm text-gray-600">Control Paling Efektif</p>
                    <p className="text-lg font-semibold text-gray-900">{rankedControls[0].nama}</p>
                    <p className="text-sm text-gray-600">
                      Value: {rankedControls[0].value.toLocaleString('id-ID')}
                    </p>
                    <p className="text-xs text-gray-500">Jenis: {rankedControls[0].jenis}</p>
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
        description="Apakah anda setuju menyimpan data Matrix 3 ke database?"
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
