import { useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { Control } from '../App';
import { addControl, deleteControl } from '../../services/dataService';
import { ConfirmActionDialog } from './ui/confirm-action-dialog';

interface ControlManagementProps {
  controls: Control[];
  setControls: (controls: Control[]) => void;
  refreshData: () => Promise<void>;
}

export function ControlManagement({ controls, setControls, refreshData }: ControlManagementProps) {
  const [nama, setNama] = useState('');
  const [deskripsi, setDeskripsi] = useState('');
  const [jenis, setJenis] = useState<'Preventive' | 'Detective' | 'Corrective'>('Preventive');
  const [error, setError] = useState('');

  type PendingAction =
    | { type: 'add'; payload: { nama: string; deskripsi?: string; jenis: Control['jenis'] } }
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

    if (!nama.trim()) {
      setError('Nama control harus diisi');
      return;
    }

    setPendingAction({
      type: 'add',
      payload: {
        nama: nama.trim(),
        deskripsi: deskripsi.trim() || undefined,
        jenis,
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
        const added = await addControl({
          nama: pendingAction.payload.nama,
          deskripsi: pendingAction.payload.deskripsi,
          jenis: pendingAction.payload.jenis,
        });
        if (!added) {
          setError('Gagal menambahkan control ke database');
          return;
        }
        setNama('');
        setDeskripsi('');
        setJenis('Preventive');
        await refreshData();
        return;
      }

      const ok = await deleteControl(pendingAction.id);
      if (!ok) {
        setError('Gagal menghapus control dari database');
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
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Control Management</h1>
        <p className="text-gray-600">Kelola kontrol untuk mengatasi threat</p>
      </div>

      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <h2 className="text-xl font-semibold mb-4 text-gray-800">Tambah Control Baru</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Nama Control *
              </label>
              <input
                type="text"
                value={nama}
                onChange={(e) => setNama(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="e.g., Backup System"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Jenis Control *
              </label>
              <select
                value={jenis}
                onChange={(e) => setJenis(e.target.value as 'Preventive' | 'Detective' | 'Corrective')}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="Preventive">Preventive</option>
                <option value="Detective">Detective</option>
                <option value="Corrective">Corrective</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Deskripsi (opsional)
              </label>
              <input
                type="text"
                value={deskripsi}
                onChange={(e) => setDeskripsi(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Deskripsi singkat"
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
            Tambah Control
          </button>
        </form>
      </div>

      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-xl font-semibold mb-4 text-gray-800">
          Daftar Control ({controls.length})
        </h2>

        {controls.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            Belum ada control.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">No</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Nama Control</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Jenis</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Deskripsi</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {controls.map((control, index) => (
                  <tr key={control.id} className="hover:bg-gray-50">
                    <td className="px-4 py-3 text-sm text-gray-700">{index + 1}</td>
                    <td className="px-4 py-3 text-sm font-medium text-gray-900">{control.nama}</td>
                    <td className="px-4 py-3 text-sm">
                      <span className={`px-2 py-1 rounded-full text-xs ${
                        control.jenis === 'Preventive' ? 'bg-green-100 text-green-800' :
                        control.jenis === 'Detective' ? 'bg-blue-100 text-blue-800' :
                        'bg-orange-100 text-orange-800'
                      }`}>
                        {control.jenis}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-700">{control.deskripsi || '-'}</td>
                    <td className="px-4 py-3 text-sm">
                      <button
                        onClick={() => handleDelete(control.id)}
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
            ? 'Apakah anda setuju menghapus data control ini dari database?'
            : 'Apakah anda setuju menambahkan data control ini ke database?'
        }
        confirmText={actionLoading ? 'Memproses...' : 'Ya'}
        cancelText="Batal"
        confirmDisabled={actionLoading}
        onConfirm={() => handleConfirm()}
      />
    </div>
  );
}
