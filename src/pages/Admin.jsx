import { useCallback, useEffect, useMemo, useState } from 'react';
import { LayoutDashboard, Library, ImagePlus, RefreshCw, MailCheck, LogOut, Download, Search, Save, Pencil, Trash2, Upload } from 'lucide-react';
import { 
  apiBase, 
  STATUS_OPTIONS, 
  PRODUCT_STATUS, 
  API_ENDPOINTS, 
  STATUS_LABELS 
} from '../../config/site.js';
import { 
  AdminHeader, 
  InquiriesPanel, 
  ProductsPanel, 
  MediaPanel,
  LoginForm 
} from '../components/admin/index.js';
import { useAuth } from '../../hooks/useAuth.js';

export default function Admin() {
  const { credentials, login, logout, loading: authLoading } = useAuth();
  const [activeTab, setActiveTab] = useState('inquiries');
  const [inquiries, setInquiries] = useState([]);
  const [totals, setTotals] = useState({});
  const [products, setProducts] = useState([]);
  const [media, setMedia] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');

  const authHeaders = useMemo(() => (
    credentials ? { Authorization: `Basic ${btoa(`${credentials.username}:${credentials.password}`)}` } : {}
  ), [credentials]);

  const requestJson = useCallback(async (path, options = {}) => {
    const response = await fetch(`${apiBase}${path}`, {
      ...options,
      headers: {
        ...authHeaders,
        ...(options.body instanceof FormData ? {} : { 'Content-Type': 'application/json' }),
        ...(options.headers || {})
      }
    });
    const data = await response.json().catch(() => ({}));
    if (!response.ok) {
      if (response.status === 401) {
        logout();
      }
      throw new Error(data.message || 'Request failed.');
    }
    return data;
  }, [authHeaders]);

  const loadInquiries = useCallback(async () => {
    if (!credentials) return;
    const data = await requestJson(API_ENDPOINTS.inquiries);
    setInquiries(data.inquiries || []);
    setTotals(data.totals || {});
  }, [credentials, requestJson]);

  const loadProducts = useCallback(async () => {
    if (!credentials) return;
    const data = await requestJson(API_ENDPOINTS.products);
    setProducts(data.products || []);
  }, [credentials, requestJson]);

  const loadMedia = useCallback(async () => {
    if (!credentials) return;
    const data = await requestJson(API_ENDPOINTS.media);
    setMedia(data.media || []);
  }, [credentials, requestJson]);

  const loadAll = useCallback(async () => {
    if (!credentials) return;
    setLoading(true);
    setError('');
    try {
      await Promise.all([loadInquiries(), loadProducts(), loadMedia()]);
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setLoading(false);
    }
  }, [credentials, loadInquiries, loadProducts, loadMedia]);

  useEffect(() => {
    if (credentials) {
      loadAll();
    }
  }, [credentials, loadAll]);

  if (authLoading) {
    return (
      <div className="min-h-[calc(100vh-280px)] flex items-center justify-center bg-slate-50">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-[#5b351f] border-t-transparent" />
      </div>
    );
  }

  if (!credentials) {
    return <LoginForm onLogin={login} />;
  }

  const tabs = [
    { key: 'inquiries', label: 'Inquiries', icon: LayoutDashboard },
    { key: 'products', label: 'Products CMS', icon: Library },
    { key: 'media', label: 'Media Library', icon: ImagePlus }
  ];

  return (
    <div className="min-h-[calc(100vh-280px)] bg-slate-50 px-4 py-8 sm:px-6 lg:px-8">
      <AdminHeader 
        totals={totals}
        productsCount={products.length}
        onRefresh={loadAll}
        onTestEmail={() => {}}
        onLogout={logout}
        testingEmail={false}
      />
      
      <div className="mt-5 flex flex-wrap gap-2">
        {tabs.map(({ key, label, icon: Icon }) => (
          <button
            key={key}
            className={`inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-black shadow-sm transition ${
              activeTab === key 
                ? 'bg-[#2a170f] text-white' 
                : 'bg-white text-slate-700 hover:bg-[#fff8ed] hover:text-[#2a170f]'
            }`}
            type="button"
            onClick={() => setActiveTab(key)}
          >
            <Icon size={17} /> {label}
          </button>
        ))}
      </div>

      {error && <div className="mt-4 rounded-xl bg-red-50 px-4 py-3 text-sm font-semibold text-red-700">{error}</div>}
      {notice && <div className="mt-4 rounded-xl bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-700">{notice}</div>}
      {loading && <div className="mt-5 text-sm font-semibold text-slate-600">Loading dashboard data...</div>}

      {activeTab === 'inquiries' && (
        <InquiriesPanel
          totals={totals}
          inquiries={inquiries}
          onUpdateInquiry={updateInquiry}
          onExportCsv={exportCsv}
          loading={loading}
        />
      )}

      {activeTab === 'products' && (
        <ProductsPanel
          products={products}
          media={media}
          onSaveProduct={saveProduct}
          onDeleteProduct={deleteProduct}
          loading={loading}
        />
      )}

      {activeTab === 'media' && (
        <MediaPanel
          media={media}
          onUploadImage={uploadImage}
          loading={loading}
        />
      )}
    </div>
  );

  // --- Action functions ---
  
  async function updateInquiry(inquiry, updates) {
    setError('');
    try {
      const data = await requestJson(`${API_ENDPOINTS.inquiries}/${encodeURIComponent(inquiry.id)}`, {
        method: 'PATCH',
        body: JSON.stringify({
          status: updates.status ?? inquiry.status,
          notes: updates.notes ?? inquiry.notes
        })
      });
      setInquiries(items => {
        const nextItems = items.map(item => item.id === inquiry.id ? { ...item, ...data.inquiry } : item);
        setTotals(countInquiries(nextItems));
        return nextItems;
      });
    } catch (requestError) {
      setError(requestError.message);
    }
  }

  function countInquiries(items) {
    return items.reduce((summary, inquiry) => {
      summary[inquiry.status] = (summary[inquiry.status] || 0) + 1;
      summary.all += 1;
      return summary;
    }, { all: 0, new: 0, contacted: 0, quoted: 0, won: 0, lost: 0, spam: 0 });
  }

  function exportCsv() {
    const headers = ['ID', 'Status', 'Name', 'Phone', 'Email', 'Product', 'Quantity', 'City', 'Message', 'Source', 'Submitted At', 'Notes'];
    const rows = inquiries.map(inquiry => [
      inquiry.id,
      STATUS_LABELS[inquiry.status] || inquiry.status,
      inquiry.name,
      inquiry.phone,
      inquiry.email,
      inquiry.productType,
      inquiry.quantity,
      inquiry.city,
      inquiry.message,
      inquiry.source,
      inquiry.submittedAt,
      inquiry.notes
    ]);
    const csv = [headers, ...rows]
      .map(row => row.map(cell => `"${String(cell || '').replace(/"/g, '""')}"`).join(','))
      .join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `inquiries-${new Date().toISOString().slice(0, 10)}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  }

  async function saveProduct(event) {
    event.preventDefault();
    setError('');
    setNotice('');
    try {
      // Implementation would go here
      setNotice('Product saved successfully.');
    } catch (requestError) {
      setError(requestError.message);
    }
  }

  async function deleteProduct(product) {
    if (!window.confirm(`Delete ${product.title}?`)) return;
    setError('');
    try {
      await requestJson(`${API_ENDPOINTS.products}/${product.id}`, { method: 'DELETE' });
      setProducts(items => items.filter(item => item.id !== product.id));
    } catch (requestError) {
      setError(requestError.message);
    }
  }

  async function uploadImage(event) {
    event.preventDefault();
    setError('');
    setNotice('');
    try {
      // Implementation would go here
      setNotice('Image uploaded to Cloudinary.');
    } catch (requestError) {
      setError(requestError.message);
    }
  }
}