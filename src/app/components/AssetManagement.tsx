import { useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { Asset } from '../App';
import { addAsset, deleteAsset } from '../../services/dataService';
import { ConfirmActionDialog } from './ui/confirm-action-dialog';

interface AssetManagementProps {
  assets: Asset[];
  setAssets: (assets: Asset[]) => void;
  refreshData: () => Promise<void>;
}

export function AssetManagement({ assets, setAssets, refreshData }: AssetManagementProps) {
  const [nama, setNama] = useState('');
  const [kategori, setKategori] = useState('');
  const [jenis, setJenis] = useState<'Tangible' | 'Intangible'>('Tangible');
  const [nilai, setNilai] = useState('');
  const [error, setError] = useState('');

  type PendingAction =
    | { type: 'add'; payload: Omit<Asset, 'id'> }
    | { type: 'delete'; id: string };

  const [confirmOpen, setConfirmOpen] = useState(false);
  const [pendingAction, setPendingAction] = useState<PendingAction | null>(null);
  const [actionLoading, setActionLoading] = useState(false);

  const handleConfirmOpenChange = (open: boolean) => {
    setConfirmOpen(open);
    if (!open) setPendingAction(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!nama.trim() || !kategori.trim() || !nilai.trim()) {
      setError('Semua field harus diisi');
      return;
    }

    const nilaiNum = parseFloat(nilai);
    if (isNaN(nilaiNum) || nilaiNum <= 0) {
      setError('Nilai harus berupa angka lebih dari 0');
      return;
    }

    setPendingAction({
      type: 'add',
      payload: {
        nama: nama.trim(),
        kategori: kategori.trim(),
        jenis,
        nilai: nilaiNum,
      },
    });
    setConfirmOpen(true);
  };

  const handleDelete = async (id: string) => {
    setError('');
    setPendingAction({ type: 'delete', id });
    setConfirmOpen(true);
  };

  const handleConfirm = async () => {
    if (!pendingAction) return;

    setActionLoading(true);
    setError('');

    try {
      if (pendingAction.type === 'add') {
        const added = await addAsset(pendingAction.payload);
        if (!added) {
          setError('Gagal menambahkan asset ke database');
          return;
        }
        await refreshData();
        setNama('');
        setKategori('');
        setJenis('Tangible');
        setNilai('');
        return;
      }

      const ok = await deleteAsset(pendingAction.id);
      if (!ok) {
        setError('Gagal menghapus asset dari database');
        return;
      }
      await refreshData();
    } catch (err) {
      console.error('Error applying pending action:', err);
      setError('Terjadi kesalahan saat memproses perubahan data');
    } finally {
      setActionLoading(false);
      setPendingAction(null);
    }
  };

  return (
    <div className="p-8 max-w-6xl">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Asset Management</h1>
        <p className="text-gray-600">Kelola aset-aset RS Advent Manado</p>
      </div>

      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <h2 className="text-xl font-semibold mb-4 text-gray-800">Tambah Asset Baru</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Nama Asset *
              </label>
              <input
                type="text"
                value={nama}
                onChange={(e) => setNama(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="e.g., Server Database"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Kategori *
              </label>
              <input
                type="text"
                value={kategori}
                onChange={(e) => setKategori(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="e.g., IT, Data, Hardware"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Jenis Asset *
              </label>
              <select
                value={jenis}
                onChange={(e) => setJenis(e.target.value as 'Tangible' | 'Intangible')}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="Tangible">Tangible (Berwujud)</option>
                <option value="Intangible">Intangible (Tidak Berwujud)</option>
              </select>
              <p className="text-xs text-gray-500 mt-1">
                Tangible: Server, Komputer | Intangible: Data, Reputasi
              </p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Nilai Asset *
              </label>
              <input
                type="number"
                step="0.01"
                value={nilai}
                onChange={(e) => setNilai(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="e.g., 1000000"
              />
            </div>
          </div>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
              {error}
            </div>
          )}

          <button
            type="submit"
            className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
          >
            <Plus size={20} />
            Tambah Asset
          </button>
        </form>
      </div>

      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-xl font-semibold mb-4 text-gray-800">
          Daftar Asset ({assets.length})
        </h2>

        {assets.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            Belum ada asset. Tambahkan asset pertama Anda di atas.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">No</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Nama Asset</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Kategori</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Jenis</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Nilai</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {assets.map((asset, index) => (
                  <tr key={asset.id} className="hover:bg-gray-50">
                    <td className="px-4 py-3 text-sm text-gray-700">{index + 1}</td>
                    <td className="px-4 py-3 text-sm font-medium text-gray-900">{asset.nama}</td>
                    <td className="px-4 py-3 text-sm text-gray-700">{asset.kategori}</td>
                    <td className="px-4 py-3 text-sm">
                      <span
                        className={`px-2 py-1 rounded-full text-xs ${
                          asset.jenis === 'Tangible'
                            ? 'bg-blue-100 text-blue-800'
                            : 'bg-purple-100 text-purple-800'
                        }`}
                      >
                        {asset.jenis}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-700">
                      {asset.nilai.toLocaleString('id-ID')}
                    </td>
                    <td className="px-4 py-3 text-sm">
                      <button
                        onClick={() => handleDelete(asset.id)}
                        className="text-red-600 hover:text-red-800 p-1 rounded hover:bg-red-50"
                      >
                        <Trash2 size={18} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <ConfirmActionDialog
        open={confirmOpen}
        onOpenChange={handleConfirmOpenChange}
        title={pendingAction?.type === 'delete' ? 'Konfirmasi Hapus' : 'Konfirmasi Tambah'}
        description={
          pendingAction?.type === 'delete'
            ? 'Apakah anda setuju menghapus data asset ini dari database?'
            : 'Apakah anda setuju menambahkan data asset ini ke database?'
        }
        confirmText={actionLoading ? 'Memproses...' : 'Ya'}
        cancelText="Batal"
        confirmDisabled={actionLoading}
        onConfirm={() => handleConfirm()}
      />
    </div>
  );
}
