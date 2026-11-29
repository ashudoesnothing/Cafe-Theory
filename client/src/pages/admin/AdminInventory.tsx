import { useEffect, useState } from 'react';
import {
  Plus,
  Minus,
  Trash2,
  Search,
  AlertTriangle,
  CheckCircle2,
  X,
} from 'lucide-react';
import { clsx } from 'clsx';
import { toast } from 'sonner';
import { adminApi, type IngredientItem } from '../../services/adminApi';
import { LoadingSpinner } from '../../components/common/LoadingSpinner';

function getStockStatus(item: IngredientItem): {
  label: string;
  badgeClass: string;
  isLow: boolean;
} {
  const ratio = item.minStockLevel > 0 ? item.availableQty / item.minStockLevel : 1;
  if (ratio <= 0.5) {
    return {
      label: 'Critical',
      badgeClass: 'bg-red-100 text-red-900 border-espresso-brown',
      isLow: true,
    };
  }
  if (ratio <= 0.85) {
    return {
      label: 'Reorder',
      badgeClass: 'bg-amber-100 text-amber-900 border-espresso-brown',
      isLow: true,
    };
  }
  if (ratio <= 1.15) {
    return {
      label: 'Low Stock',
      badgeClass: 'bg-admin-caramel/35 text-espresso-brown border-espresso-brown',
      isLow: true,
    };
  }
  return {
    label: 'Healthy',
    badgeClass: 'bg-emerald-100 text-emerald-900 border-espresso-brown',
    isLow: false,
  };
}

export default function AdminInventory() {
  const [items, setItems] = useState<IngredientItem[]>([]);
  const [search, setSearch] = useState('');
  const [filterLow, setFilterLow] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [showAdd, setShowAdd] = useState(false);

  const [name, setName] = useState('');
  const [unit, setUnit] = useState('kg');
  const [availableQty, setAvailableQty] = useState('');
  const [minStockLevel, setMinStockLevel] = useState('');
  const [dailyUsage, setDailyUsage] = useState('1');
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    adminApi
      .getIngredients()
      .then(setItems)
      .catch(() => toast.error('Failed to load inventory'))
      .finally(() => setIsLoading(false));
  }, []);

  const adjustQty = async (item: IngredientItem, delta: number) => {
    const nextQty = Math.max(0, Math.round((item.availableQty + delta) * 10) / 10);
    try {
      const updated = await adminApi.updateIngredient(item.id, {
        availableQty: nextQty,
      });
      setItems((prev) => prev.map((i) => (i.id === updated.id ? updated : i)));
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Failed to update stock');
    }
  };

  const handleDelete = async (item: IngredientItem) => {
    try {
      await adminApi.deleteIngredient(item.id);
      setItems((prev) => prev.filter((i) => i.id !== item.id));
      toast.success(`${item.name} removed`);
    } catch {
      toast.error('Failed to remove ingredient');
    }
  };

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    try {
      const created = await adminApi.createIngredient({
        name,
        unit,
        availableQty: Number(availableQty) || 0,
        minStockLevel: Number(minStockLevel) || 1,
        dailyUsage: Number(dailyUsage) || 1,
      });
      setItems((prev) =>
        [...prev, created].sort((a, b) => a.name.localeCompare(b.name))
      );
      setShowAdd(false);
      setName('');
      setAvailableQty('');
      setMinStockLevel('');
      toast.success(`${created.name} added to inventory!`);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Failed to add ingredient');
    } finally {
      setIsSaving(false);
    }
  };

  if (isLoading) return <LoadingSpinner label="Loading café inventory..." />;

  const lowCount = items.filter((i) => getStockStatus(i).isLow).length;
  const criticalCount = items.filter(
    (i) => getStockStatus(i).label === 'Critical'
  ).length;

  const filtered = items.filter((i) => {
    const matchesSearch =
      !search.trim() ||
      i.name.toLowerCase().includes(search.trim().toLowerCase());
    const matchesLow = !filterLow || getStockStatus(i).isLow;
    return matchesSearch && matchesLow;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-3xl font-bold text-espresso-brown">
            Inventory Management
          </h2>
          <p className="text-xs text-espresso-brown/70 mt-1">
            Live PostgreSQL ingredient stock levels, thresholds, and reorder alerts
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="relative w-56">
            <Search className="w-4 h-4 text-espresso-brown/60 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search ingredients..."
              className="w-full pl-9 pr-3 py-2 bg-white border-2 border-espresso-brown rounded-lg text-xs font-semibold shadow-admin-sm focus:outline-none"
            />
          </div>

          <button
            type="button"
            onClick={() => setShowAdd(true)}
            className="inline-flex items-center gap-1.5 px-4 py-2 bg-espresso-brown text-warm-cream border-2 border-espresso-brown rounded-lg shadow-admin-sm text-xs font-bold cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            Add Ingredient
          </button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white border-2 border-espresso-brown rounded-xl shadow-admin-sm p-4">
          <p className="text-xs font-bold uppercase text-espresso-brown/70">
            Total Ingredients
          </p>
          <p className="font-display text-2xl font-black text-espresso-brown mt-1">
            {items.length}
          </p>
        </div>
        <div className="bg-white border-2 border-espresso-brown rounded-xl shadow-admin-sm p-4">
          <p className="text-xs font-bold uppercase text-espresso-brown/70">
            Low / Reorder Alerts
          </p>
          <p className="font-display text-2xl font-black text-admin-caramel mt-1">
            {lowCount}
          </p>
        </div>
        <div className="bg-white border-2 border-espresso-brown rounded-xl shadow-admin-sm p-4">
          <p className="text-xs font-bold uppercase text-espresso-brown/70">
            Critical Stock
          </p>
          <p className="font-display text-2xl font-black text-red-700 mt-1">
            {criticalCount}
          </p>
        </div>
      </div>

      {/* Filter Toggle */}
      <div className="flex gap-2">
        <button
          type="button"
          onClick={() => setFilterLow(false)}
          className={clsx(
            'px-3.5 py-1.5 rounded-lg border-2 border-espresso-brown text-xs font-bold cursor-pointer',
            !filterLow
              ? 'bg-espresso-brown text-warm-cream'
              : 'bg-white text-espresso-brown'
          )}
        >
          All ({items.length})
        </button>
        <button
          type="button"
          onClick={() => setFilterLow(true)}
          className={clsx(
            'px-3.5 py-1.5 rounded-lg border-2 border-espresso-brown text-xs font-bold cursor-pointer',
            filterLow
              ? 'bg-espresso-brown text-warm-cream'
              : 'bg-white text-espresso-brown'
          )}
        >
          Needs Attention ({lowCount})
        </button>
      </div>

      {/* Inventory Table */}
      <div className="bg-white border-2 border-espresso-brown rounded-xl shadow-admin p-5 overflow-x-auto">
        <table className="w-full text-left border-collapse min-w-[680px]">
          <thead>
            <tr className="border-b-2 border-espresso-brown text-xs font-extrabold uppercase tracking-wider text-espresso-brown/75">
              <th className="py-3 pr-3">Ingredient</th>
              <th className="py-3 px-3">Available Qty</th>
              <th className="py-3 px-3">Min Threshold</th>
              <th className="py-3 px-3">Est. Days Left</th>
              <th className="py-3 px-3">Status</th>
              <th className="py-3 pl-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-espresso-brown/15 text-xs">
            {filtered.map((item) => {
              const st = getStockStatus(item);
              const daysLeft =
                item.dailyUsage > 0
                  ? Math.round((item.availableQty / item.dailyUsage) * 10) / 10
                  : 0;
              return (
                <tr key={item.id}>
                  <td className="py-3 pr-3 font-bold text-espresso-brown">
                    {item.name}
                  </td>
                  <td className="py-3 px-3">
                    <div className="inline-flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => adjustQty(item, -0.5)}
                        aria-label={`Decrease ${item.name}`}
                        className="w-7 h-7 rounded border-2 border-espresso-brown bg-warm-cream hover:bg-white flex items-center justify-center cursor-pointer"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="font-extrabold min-w-[60px] text-center">
                        {item.availableQty} {item.unit}
                      </span>
                      <button
                        type="button"
                        onClick={() => adjustQty(item, 1)}
                        aria-label={`Restock ${item.name}`}
                        className="w-7 h-7 rounded border-2 border-espresso-brown bg-warm-cream hover:bg-white flex items-center justify-center cursor-pointer"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                  </td>
                  <td className="py-3 px-3 text-espresso-brown/75">
                    {item.minStockLevel} {item.unit}
                  </td>
                  <td className="py-3 px-3 font-semibold">~{daysLeft}d</td>
                  <td className="py-3 px-3">
                    <span
                      className={clsx(
                        'inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md border font-extrabold uppercase text-[10px]',
                        st.badgeClass
                      )}
                    >
                      {st.isLow ? (
                        <AlertTriangle className="w-3 h-3" />
                      ) : (
                        <CheckCircle2 className="w-3 h-3" />
                      )}
                      {st.label}
                    </span>
                  </td>
                  <td className="py-3 pl-3 text-right">
                    <button
                      type="button"
                      onClick={() => handleDelete(item)}
                      aria-label={`Delete ${item.name}`}
                      className="p-1.5 rounded-lg hover:bg-red-50 text-espresso-brown/60 hover:text-red-700 cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Add Ingredient Modal */}
      {showAdd && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-espresso-brown/50"
          onClick={() => setShowAdd(false)}
        >
          <form
            onSubmit={handleAdd}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md bg-white border-3 border-espresso-brown rounded-2xl shadow-admin p-6 space-y-4"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-display text-xl font-bold text-espresso-brown">
                Add Ingredient
              </h3>
              <button
                type="button"
                onClick={() => setShowAdd(false)}
                className="p-1 rounded-lg hover:bg-warm-cream cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <label className="font-bold block mb-1">Ingredient Name</label>
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  className="w-full px-3 py-2 border-2 border-espresso-brown rounded-lg"
                  placeholder="Vanilla Bean Syrup"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-bold block mb-1">Unit</label>
                  <input
                    value={unit}
                    onChange={(e) => setUnit(e.target.value)}
                    required
                    className="w-full px-3 py-2 border-2 border-espresso-brown rounded-lg"
                    placeholder="L / kg / packs"
                  />
                </div>
                <div>
                  <label className="font-bold block mb-1">Available Qty</label>
                  <input
                    type="number"
                    step="0.1"
                    min="0"
                    value={availableQty}
                    onChange={(e) => setAvailableQty(e.target.value)}
                    required
                    className="w-full px-3 py-2 border-2 border-espresso-brown rounded-lg"
                    placeholder="5"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-bold block mb-1">Min Stock Level</label>
                  <input
                    type="number"
                    step="0.1"
                    min="0.1"
                    value={minStockLevel}
                    onChange={(e) => setMinStockLevel(e.target.value)}
                    required
                    className="w-full px-3 py-2 border-2 border-espresso-brown rounded-lg"
                    placeholder="3"
                  />
                </div>
                <div>
                  <label className="font-bold block mb-1">Est. Daily Usage</label>
                  <input
                    type="number"
                    step="0.1"
                    min="0.1"
                    value={dailyUsage}
                    onChange={(e) => setDailyUsage(e.target.value)}
                    required
                    className="w-full px-3 py-2 border-2 border-espresso-brown rounded-lg"
                    placeholder="1"
                  />
                </div>
              </div>
            </div>

            <button
              type="submit"
              disabled={isSaving}
              className="w-full py-2.5 bg-espresso-brown text-warm-cream border-2 border-espresso-brown rounded-lg shadow-admin-sm text-xs font-bold cursor-pointer disabled:opacity-50"
            >
              {isSaving ? 'Saving...' : 'Save Ingredient'}
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
