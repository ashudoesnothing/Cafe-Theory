import { useEffect, useState } from 'react';
import { Plus, Search, Star, CheckCircle2, XCircle, X } from 'lucide-react';
import { clsx } from 'clsx';
import { toast } from 'sonner';
import { adminApi } from '../../services/adminApi';
import type { Category, Product } from '../../types';
import { formatPrice } from '../../utils/format';
import { LoadingSpinner } from '../../components/common/LoadingSpinner';

export default function AdminMenu() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [search, setSearch] = useState('');
  const [selectedCat, setSelectedCat] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [showAdd, setShowAdd] = useState(false);

  const [newName, setNewName] = useState('');
  const [newPrice, setNewPrice] = useState('');
  const [newCatId, setNewCatId] = useState('');
  const [newDesc, setNewDesc] = useState('');
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    adminApi
      .getProducts()
      .then((res) => {
        setProducts(res.products);
        setCategories(res.categories);
        if (res.categories[0]) setNewCatId(res.categories[0].id);
      })
      .catch(() => toast.error('Failed to load products'))
      .finally(() => setIsLoading(false));
  }, []);

  const toggleField = async (
    product: Product,
    field: 'isAvailable' | 'isFeatured'
  ) => {
    try {
      const updated = await adminApi.updateProduct(product.id, {
        [field]: !product[field],
      });
      setProducts((prev) =>
        prev.map((p) => (p.id === updated.id ? updated : p))
      );
      toast.success(`${updated.name} updated`);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Update failed');
    }
  };

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    const priceNum = Number(newPrice);
    if (!newName.trim() || !priceNum || priceNum <= 0 || !newCatId) {
      toast.error('Please enter a valid name, category, and positive price');
      return;
    }
    setIsSaving(true);
    try {
      const created = await adminApi.createProduct({
        name: newName,
        price: priceNum,
        categoryId: newCatId,
        description: newDesc,
      });
      setProducts((prev) => [created, ...prev]);
      setShowAdd(false);
      setNewName('');
      setNewPrice('');
      setNewDesc('');
      toast.success(`${created.name} added to menu!`);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Failed to create product');
    } finally {
      setIsSaving(false);
    }
  };

  if (isLoading) return <LoadingSpinner label="Loading menu catalog..." />;

  const filtered = products.filter((p) => {
    const matchesCat = !selectedCat || p.categoryId === selectedCat;
    const q = search.trim().toLowerCase();
    const matchesSearch =
      !q ||
      p.name.toLowerCase().includes(q) ||
      (p.description || '').toLowerCase().includes(q);
    return matchesCat && matchesSearch;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-3xl font-bold text-espresso-brown">
            Menu &amp; Products
          </h2>
          <p className="text-xs text-espresso-brown/70 mt-1">
            {products.length} items in PostgreSQL — toggle availability or featured
            status live
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="relative w-60">
            <Search className="w-4 h-4 text-espresso-brown/60 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search products..."
              className="w-full pl-9 pr-3 py-2 bg-white border-2 border-espresso-brown rounded-lg text-xs font-semibold shadow-admin-sm focus:outline-none"
            />
          </div>

          <button
            type="button"
            onClick={() => setShowAdd(true)}
            className="inline-flex items-center gap-1.5 px-4 py-2 bg-espresso-brown text-warm-cream border-2 border-espresso-brown rounded-lg shadow-admin-sm text-xs font-bold cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            Add Product
          </button>
        </div>
      </div>

      {/* Category Filter */}
      <div className="flex items-center gap-2 overflow-x-auto scrollbar-hide pb-1">
        <button
          type="button"
          onClick={() => setSelectedCat('')}
          className={clsx(
            'px-3.5 py-1.5 rounded-lg border-2 border-espresso-brown text-xs font-bold whitespace-nowrap cursor-pointer',
            selectedCat === ''
              ? 'bg-espresso-brown text-warm-cream'
              : 'bg-white text-espresso-brown hover:bg-warm-cream'
          )}
        >
          All ({products.length})
        </button>
        {categories.map((c) => (
          <button
            key={c.id}
            type="button"
            onClick={() => setSelectedCat(c.id)}
            className={clsx(
              'px-3.5 py-1.5 rounded-lg border-2 border-espresso-brown text-xs font-bold whitespace-nowrap cursor-pointer',
              selectedCat === c.id
                ? 'bg-espresso-brown text-warm-cream'
                : 'bg-white text-espresso-brown hover:bg-warm-cream'
            )}
          >
            {c.name}
          </button>
        ))}
      </div>

      {/* Products Table */}
      <div className="bg-white border-2 border-espresso-brown rounded-xl shadow-admin p-5 overflow-x-auto">
        <table className="w-full text-left border-collapse min-w-[640px]">
          <thead>
            <tr className="border-b-2 border-espresso-brown text-xs font-extrabold uppercase tracking-wider text-espresso-brown/75">
              <th className="py-3 pr-3">Product</th>
              <th className="py-3 px-3">Category</th>
              <th className="py-3 px-3">Price</th>
              <th className="py-3 px-3">Availability</th>
              <th className="py-3 pl-3">Featured</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-espresso-brown/15 text-xs">
            {filtered.map((p) => (
              <tr key={p.id}>
                <td className="py-3 pr-3 font-bold text-espresso-brown">
                  {p.name}
                </td>
                <td className="py-3 px-3 text-espresso-brown/75">
                  {p.category?.name || '—'}
                </td>
                <td className="py-3 px-3 font-extrabold">
                  {formatPrice(p.price)}
                </td>
                <td className="py-3 px-3">
                  <button
                    type="button"
                    onClick={() => toggleField(p, 'isAvailable')}
                    className={clsx(
                      'inline-flex items-center gap-1 px-2.5 py-1 rounded-md border border-espresso-brown font-bold cursor-pointer',
                      p.isAvailable
                        ? 'bg-emerald-100 text-emerald-900'
                        : 'bg-red-100 text-red-900'
                    )}
                  >
                    {p.isAvailable ? (
                      <>
                        <CheckCircle2 className="w-3.5 h-3.5" /> Available
                      </>
                    ) : (
                      <>
                        <XCircle className="w-3.5 h-3.5" /> Sold Out
                      </>
                    )}
                  </button>
                </td>
                <td className="py-3 pl-3">
                  <button
                    type="button"
                    onClick={() => toggleField(p, 'isFeatured')}
                    className={clsx(
                      'inline-flex items-center gap-1 px-2.5 py-1 rounded-md border border-espresso-brown font-bold cursor-pointer',
                      p.isFeatured
                        ? 'bg-admin-caramel text-espresso-brown'
                        : 'bg-warm-cream text-espresso-brown/70'
                    )}
                  >
                    <Star
                      className={clsx('w-3.5 h-3.5', p.isFeatured && 'fill-current')}
                    />
                    {p.isFeatured ? 'Featured' : 'Standard'}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Add Product Modal */}
      {showAdd && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-espresso-brown/50"
          onClick={() => setShowAdd(false)}
        >
          <form
            onSubmit={handleCreate}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md bg-white border-3 border-espresso-brown rounded-2xl shadow-admin p-6 space-y-4"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-display text-xl font-bold text-espresso-brown">
                Add Menu Item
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
                <label className="font-bold block mb-1">Product Name</label>
                <input
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  required
                  className="w-full px-3 py-2 border-2 border-espresso-brown rounded-lg"
                  placeholder="Hazelnut Cortado"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-bold block mb-1">Price (₹)</label>
                  <input
                    type="number"
                    min="1"
                    value={newPrice}
                    onChange={(e) => setNewPrice(e.target.value)}
                    required
                    className="w-full px-3 py-2 border-2 border-espresso-brown rounded-lg"
                    placeholder="219"
                  />
                </div>
                <div>
                  <label className="font-bold block mb-1">Category</label>
                  <select
                    value={newCatId}
                    onChange={(e) => setNewCatId(e.target.value)}
                    className="w-full px-3 py-2 border-2 border-espresso-brown rounded-lg bg-white"
                  >
                    {categories.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <div>
                <label className="font-bold block mb-1">Description</label>
                <textarea
                  rows={2}
                  value={newDesc}
                  onChange={(e) => setNewDesc(e.target.value)}
                  className="w-full px-3 py-2 border-2 border-espresso-brown rounded-lg"
                  placeholder="Rich espresso with roasted hazelnut..."
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={isSaving}
              className="w-full py-2.5 bg-espresso-brown text-warm-cream border-2 border-espresso-brown rounded-lg shadow-admin-sm text-xs font-bold cursor-pointer disabled:opacity-50"
            >
              {isSaving ? 'Saving...' : 'Create Product'}
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
