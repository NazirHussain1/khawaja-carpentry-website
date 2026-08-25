import { RefreshCw, MailCheck, LogOut, Download, Search, Trash2, Pencil } from 'lucide-react';
import { STATUS_OPTIONS, STATUS_LABELS, STATUS_CLASSES } from '../../config/site.js';
import { formatDate } from '../../utils/date.js';
import { Card, Button, PrimaryButton, SecondaryButton, DarkButton } from '../ui/index.js';

export function AdminHeader({ 
  totals, 
  productsCount, 
  onRefresh, 
  onTestEmail, 
  onLogout, 
  testingEmail 
}) {
  return (
    <div className="rounded-none bg-[#2a170f] p-6 text-white shadow-xl shadow-slate-950/10">
      <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <span className="text-xs font-black uppercase tracking-[0.2em] text-[#f3c16a]">Admin Dashboard</span>
          <h1 className="mt-2 text-3xl font-black">Control Center</h1>
          <p className="mt-2 text-sm text-slate-300">Manage website leads, product catalogue, and Cloudinary images.</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <SecondaryButton onClick={onRefresh}><RefreshCw size={16} /> Refresh</SecondaryButton>
          <SecondaryButton onClick={onTestEmail} disabled={testingEmail}>
            <MailCheck size={16} /> {testingEmail ? 'Testing...' : 'Test Email'}
          </SecondaryButton>
          <button className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2.5 text-sm font-bold text-[#2a170f] transition hover:bg-slate-100" type="button" onClick={onLogout}>
            <LogOut size={16} /> Logout
          </button>
        </div>
      </div>
      <div className="mt-6 grid gap-3 border-t border-white/10 pt-5 sm:grid-cols-3">
        <StatCard value={totals.all || 0} label="Total inquiries" />
        <StatCard value={totals.new || 0} label="New inquiries" />
        <StatCard value={productsCount} label="Managed products" />
      </div>
    </div>
  );
}

function StatCard({ value, label }) {
  return (
    <div className="rounded-none border border-white/10 bg-white/10 px-4 py-3">
      <span className="block text-xs font-bold uppercase tracking-wide text-slate-300">{label}</span>
      <strong className="mt-1 block text-2xl font-black text-white">{value}</strong>
    </div>
  );
}

export function InquiriesPanel({ totals, inquiries, onUpdateInquiry, onExportCsv, loading }) {
  const [statusFilter, setStatusFilter] = useState('all');
  const [query, setQuery] = useState('');

  const filteredInquiries = useMemo(() => {
    const text = query.toLowerCase();
    return inquiries.filter(inquiry => {
      const matchesStatus = statusFilter === 'all' || inquiry.status === statusFilter;
      const searchable = [
        inquiry.id, inquiry.name, inquiry.phone, inquiry.email,
        inquiry.productType, inquiry.quantity, inquiry.city,
        inquiry.message, inquiry.source, inquiry.notes
      ].join(' ').toLowerCase();
      return matchesStatus && (!text || searchable.includes(text));
    });
  }, [inquiries, query, statusFilter]);

  return (
    <div className="mt-6">
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-7">
        {['all', ...STATUS_OPTIONS.map(o => o.value)].map(status => (
          <button
            key={status}
            className={`rounded-xl border px-4 py-3 text-left transition ${
              statusFilter === status 
                ? 'border-[#5b351f] bg-white shadow-md shadow-[#2a170f]/10' 
                : 'border-[#ead2b5] bg-white hover:border-[#8b4f24]'
            }`}
            type="button"
            onClick={() => setStatusFilter(status)}
          >
            <span className="block text-xs font-black uppercase tracking-wide text-slate-500">
              {status === 'all' ? 'All' : STATUS_LABELS[status]}
            </span>
            <strong className="mt-1 block text-2xl font-black text-[#2a170f]">{totals[status] || 0}</strong>
          </button>
        ))}
      </div>

      <div className="mt-6 flex flex-col gap-3 rounded-none border border-[#ead2b5] bg-white p-4 shadow-sm sm:flex-row sm:items-center">
        <label className="relative flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input
            className="w-full rounded-none border border-[#ead2b5] py-3 pl-10 pr-4 text-sm outline-none focus:border-[#8b4f24] focus:ring-4 focus:ring-[#8b4f24]/20"
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Search by customer, phone, product, city, or message"
          />
        </label>
        <SecondaryButton onClick={onExportCsv}><Download size={16} /> CSV Export</SecondaryButton>
      </div>

      <div className="mt-6 overflow-hidden rounded-none border border-[#ead2b5] bg-white shadow-xl shadow-slate-950/5">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
            <thead className="bg-[#f7efe2] text-xs uppercase tracking-wide text-slate-500">
              <tr>
                <th className="px-4 py-3 font-black">Customer</th>
                <th className="px-4 py-3 font-black">Request</th>
                <th className="px-4 py-3 font-black">Message</th>
                <th className="px-4 py-3 font-black">Status</th>
                <th className="px-4 py-3 font-black">Notes</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredInquiries.map(inquiry => (
                <InquiryRow key={inquiry.id} inquiry={inquiry} onUpdate={onUpdateInquiry} loading={loading} />
              ))}
            </tbody>
          </table>
        </div>
        {!loading && filteredInquiries.length === 0 && (
          <div className="px-4 py-12 text-center text-sm font-semibold text-slate-500">
            No inquiries match the current filters.
          </div>
        )}
      </div>
    </div>
  );
}

function InquiryRow({ inquiry, onUpdate, loading }) {
  const [savingId, setSavingId] = useState('');
  const [notes, setNotes] = useState(inquiry.notes || '');

  const handleStatusChange = async (newStatus) => {
    setSavingId(inquiry.id);
    try {
      await onUpdate(inquiry, { status: newStatus });
    } finally {
      setSavingId('');
    }
  };

  const handleNotesBlur = async () => {
    if (notes !== inquiry.notes) {
      setSavingId(inquiry.id);
      try {
        await onUpdate(inquiry, { notes });
      } finally {
        setSavingId('');
      }
    }
  };

  return (
    <tr className="align-top hover:bg-slate-50/80">
      <td className="w-64 px-4 py-4">
        <strong className="block text-slate-950">{inquiry.name}</strong>
        <a className="mt-1 block text-[#8b4f24] hover:text-[#5b351f]" href={`tel:${inquiry.phone}`}>{inquiry.phone}</a>
        <a className="mt-1 block break-all text-slate-600 hover:text-[#8b4f24]" href={`mailto:${inquiry.email}`}>{inquiry.email}</a>
        <span className="mt-2 block text-xs font-semibold text-slate-500">{formatDate(inquiry.submittedAt)}</span>
      </td>
      <td className="w-60 px-4 py-4">
        <span className="font-bold text-slate-900">{inquiry.productType}</span>
        <span className="mt-1 block text-slate-600">Qty: {inquiry.quantity || 'Not provided'}</span>
        <span className="mt-1 block text-slate-600">City: {inquiry.city || 'Not provided'}</span>
        <span className="mt-2 block break-all text-xs text-slate-500">{inquiry.source}</span>
      </td>
      <td className="min-w-72 px-4 py-4 text-slate-700">
        <p className="max-w-xl leading-6">{inquiry.message}</p>
      </td>
      <td className="w-44 px-4 py-4">
        <select
          className={`w-full rounded-none px-3 py-2 text-sm font-bold capitalize ring-1 ${STATUS_CLASSES[inquiry.status] || STATUS_CLASSES.new}`}
          value={inquiry.status}
          onChange={e => handleStatusChange(e.target.value)}
          disabled={savingId === inquiry.id}
        >
          {STATUS_OPTIONS.map(status => <option key={status.value} value={status.value}>{status.label}</option>)}
        </select>
        {savingId === inquiry.id && <span className="mt-2 block text-xs font-semibold text-slate-500">Saving...</span>}
      </td>
      <td className="w-72 px-4 py-4">
        <textarea
          className="min-h-24 w-full rounded-none border border-[#ead2b5] px-3 py-2 text-sm outline-none focus:border-[#8b4f24] focus:ring-4 focus:ring-[#8b4f24]/20"
          defaultValue={inquiry.notes}
          placeholder="Follow-up notes"
          onChange={e => setNotes(e.target.value)}
          onBlur={handleNotesBlur}
        />
      </td>
    </tr>
  );
}

import { useState, useMemo } from 'react';