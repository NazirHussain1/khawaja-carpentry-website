import { useState } from 'react';
import { Pencil, Trash2, Save, Upload, ImagePlus, Search } from 'lucide-react';
import { PRODUCT_STATUS } from '../../config/site.js';
import { Card, Button, PrimaryButton, SecondaryButton, Input, Textarea } from '../ui/index.js';

export function ProductsPanel({ products, media, onSaveProduct, onDeleteProduct, loading }) {
  const [editingProductId, setEditingProductId] = useState('');
  const [productForm, setProductForm] = useState(getEmptyProduct());
  const [savingId, setSavingId] = useState('');

  function getEmptyProduct() {
    return {
      title: '', slug: '', category: '', summary: '', description: '',
      href: '', buttonLabel: 'Learn More', imageUrl: '', specs: '',
      status: 'active', featured: true, sortOrder: 100
    };
  }

  function productToForm(product) {
    return {
      title: product.title || '',
      slug: product.slug || '',
      category: product.category || '',
      summary: product.summary || '',
      description: product.description || '',
      href: product.href || '',
      buttonLabel: product.buttonLabel || 'Learn More',
      imageUrl: product.imageUrl || '',
      specs: Array.isArray(product.specs) ? product.specs.join('\n') : product.specs || '',
      status: product.status || 'active',
      featured: Boolean(product.featured),
      sortOrder: product.sortOrder ?? 100
    };
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSavingId('product');
    try {
      await onSaveProduct(editingProductId ? { ...productForm, id: editingProductId } : productForm);
      setProductForm(getEmptyProduct());
      setEditingProductId('');
    } finally {
      setSavingId('');
    }
  };

  const handleEdit = (product) => {
    setEditingProductId(product.id);
    setProductForm(productToForm(product));
  };

  const handleDelete = async (product) => {
    if (!window.confirm(`Delete ${product.title}?`)) return;
    setSavingId(product.id);
    try {
      await onDeleteProduct(product);
    } finally {
      setSavingId('');
    }
  };

  const handleImageSelect = (url) => {
    setProductForm(prev => ({ ...prev, imageUrl: url }));
  };

  return (
    <div className="mt-6 grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
      <form className="rounded-none border border-[#ead2b5] bg-white p-6 shadow-xl shadow-slate-950/5" onSubmit={handleSubmit}>
        <div className="flex items-center justify-between gap-3">
          <h2 className="text-2xl font-black text-[#2a170f]">{editingProductId ? 'Edit Product' : 'Add Product'}</h2>
          {editingProductId && (
            <SecondaryButton type="button" onClick={() => { setEditingProductId(''); setProductForm(getEmptyProduct()); }}>
              New Product
            </SecondaryButton>
          )}
        </div>
        <div className="mt-6 grid gap-4">
          <Input label="Title" value={productForm.title} onChange={v => setProductForm(f => ({ ...f, title: v }))} required />
          <Input label="Slug" value={productForm.slug} onChange={v => setProductForm(f => ({ ...f, slug: v }))} placeholder="wooden-pallets" required />
          <Input label="Category" value={productForm.category} onChange={v => setProductForm(f => ({ ...f, category: v }))} />
          <Input label="Summary" value={productForm.summary} onChange={v => setProductForm(f => ({ ...f, summary: v }))} required />
          <Textarea label="Description" value={productForm.description} onChange={v => setProductForm(f => ({ ...f, description: v }))} />
          <Input label="Link / Page URL" value={productForm.href} onChange={v => setProductForm(f => ({ ...f, href: v }))} placeholder="/wooden-pallets" />
          <Input label="Button Label" value={productForm.buttonLabel} onChange={v => setProductForm(f => ({ ...f, buttonLabel: v }))} />
          <Input label="Image URL" value={productForm.imageUrl} onChange={v => setProductForm(f => ({ ...f, imageUrl: v }))} required />
          
          {media.length > 0 && (
            <Card className="bg-[#f7efe2]">
              <span className="text-sm font-bold text-slate-700 block mb-2">Select Uploaded Image</span>
              <div className="flex gap-2 overflow-x-auto pb-2">
                {media.slice(0, 12).map(item => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleImageSelect(item.url)}
                    className="size-16 shrink-0 overflow-hidden rounded-none border border-[#ead2b5] hover:border-[#8b4f24]"
                    aria-label={`Use ${item.alt || item.originalName}`}
                  >
                    <img className="h-full w-full object-cover" src={item.url} alt={item.alt || item.originalName || 'Uploaded media'} />
                  </button>
                ))}
              </div>
            </Card>
          )}

          <Textarea label="Specs / Badges (one per line)" value={productForm.specs} onChange={v => setProductForm(f => ({ ...f, specs: v }))} />
          
          <div className="grid gap-4 sm:grid-cols-3">
            <label className="text-sm font-bold text-slate-700">
              Status
              <select
                className="mt-2 w-full rounded-none border border-[#ead2b5] px-4 py-3 text-sm outline-none focus:border-[#8b4f24]"
                value={productForm.status}
                onChange={e => setProductForm(f => ({ ...f, status: e.target.value }))}
              >
                {PRODUCT_STATUS.map(s => <option key={s.value} value={s.value}>{s.label}</option>)}
              </select>
            </label>
            <Input 
              label="Sort Order" 
              type="number" 
              value={productForm.sortOrder} 
              onChange={v => setProductForm(f => ({ ...f, sortOrder: Number(v) }))} 
            />
            <label className="flex items-center gap-3 pt-8 text-sm font-bold text-slate-700">
              <input
                type="checkbox"
                checked={productForm.featured}
                onChange={e => setProductForm(f => ({ ...f, featured: e.target.checked }))}
                className="rounded border-[#ead2b5] text-[#5b351f] focus:ring-[#8b4f24]"
              />
              Featured
            </label>
          </div>

          <PrimaryButton type="submit" disabled={savingId === 'product'}>
            <Save size={17} /> {savingId === 'product' ? 'Saving...' : 'Save Product'}
          </PrimaryButton>
        </div>
      </form>

      <Card>
        <div className="flex items-center justify-between gap-3 mb-5">
          <h2 className="text-2xl font-black text-[#2a170f]">Managed Products</h2>
          <span className="text-sm text-slate-500">{products.length} products</span>
        </div>
        <div className="grid gap-4">
          {products.map(product => (
            <ProductRow 
              key={product.id} 
              product={product} 
              onEdit={handleEdit} 
              onDelete={handleDelete}
              saving={savingId === product.id}
            />
          ))}
          {products.length === 0 && (
            <div className="text-center py-12 text-slate-500">No products yet. Add your first product using the form.</div>
          )}
        </div>
      </Card>
    </div>
  );
}

function ProductRow({ product, onEdit, onDelete, saving }) {
  return (
    <article className="grid gap-4 rounded-none border border-[#ead2b5] p-4 sm:grid-cols-[96px_1fr_auto]">
      <img className="h-24 w-full rounded-none object-cover sm:w-24" src={product.imageUrl} alt={product.title} />
      <div>
        <div className="flex flex-wrap items-center gap-2">
          <h3 className="font-black text-[#2a170f]">{product.title}</h3>
          <span className={`rounded-full px-3 py-1 text-xs font-black ${product.status === 'draft' ? 'bg-amber-50 text-amber-700' : 'bg-emerald-50 text-emerald-700'}`}>
            {product.status}
          </span>
        </div>
        <p className="mt-1 text-sm leading-6 text-slate-600">{product.summary}</p>
        <span className="mt-2 block text-xs font-semibold text-slate-500">{product.slug} | Order {product.sortOrder}</span>
      </div>
      <div className="flex gap-2 sm:flex-col">
        <button
          type="button"
          onClick={() => onEdit(product)}
          className="grid size-10 place-items-center rounded-none bg-[#fff8ed] text-[#8b4f24] transition hover:bg-[#f3c16a]/30"
          aria-label={`Edit ${product.title}`}
        >
          <Pencil size={17} />
        </button>
        <button
          type="button"
          onClick={() => onDelete(product)}
          className="grid size-10 place-items-center rounded-none bg-red-50 text-red-700 transition hover:bg-red-100"
          aria-label={`Delete ${product.title}`}
          disabled={saving}
        >
          <Trash2 size={17} />
        </button>
      </div>
    </article>
  );
}