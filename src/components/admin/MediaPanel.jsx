import { useState } from 'react';
import { Upload, ImagePlus, Search, Link2 } from 'lucide-react';
import { Card, Button, PrimaryButton, Input } from '../ui/index.js';

export function MediaPanel({ media, onUploadImage, loading, onImageSelect }) {
  const [uploading, setUploading] = useState(false);
  const [altText, setAltText] = useState('');

  const handleUpload = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const file = form.image.files[0];
    if (!file) return;

    const formData = new FormData(form);
    formData.append('alt', altText);

    setUploading(true);
    try {
      await onUploadImage(formData);
      setAltText('');
      form.reset();
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="mt-6 grid gap-6 lg:grid-cols-[380px_1fr]">
      <form className="rounded-none border border-[#ead2b5] bg-white p-6 shadow-xl shadow-slate-950/5" onSubmit={handleUpload}>
        <h2 className="text-2xl font-black text-[#2a170f]">Upload Image</h2>
        <p className="mt-2 text-sm leading-6 text-slate-600">Images upload to Cloudinary and can be selected for products.</p>
        
        <label className="mt-5 block text-sm font-bold text-slate-700">
          Image
          <input
            className="mt-2 w-full rounded-none border border-[#ead2b5] px-4 py-3 text-sm"
            type="file"
            name="image"
            accept="image/*"
            required
          />
        </label>
        
        <Input 
          label="Alt Text" 
          value={altText} 
          onChange={setAltText} 
          placeholder="Wooden pallet stack" 
        />
        
        <PrimaryButton type="submit" disabled={uploading} className="mt-5 w-full">
          <Upload size={17} /> {uploading ? 'Uploading...' : 'Upload to Cloudinary'}
        </PrimaryButton>
      </form>

      <Card>
        <div className="flex items-center justify-between gap-3 mb-5">
          <h2 className="text-2xl font-black text-[#2a170f]">Media Library</h2>
          <span className="text-sm text-slate-500">{media.length} images</span>
        </div>
        
        {media.length > 0 ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {media.map(item => (
              <MediaCard key={item.id} item={item} onSelect={onImageSelect} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12 text-slate-500">
            <ImagePlus className="mx-auto text-4xl mb-3 text-slate-300" />
            <p>No media uploaded yet.</p>
            <p className="text-sm mt-1">Upload your first image using the form on the left.</p>
          </div>
        )}
      </Card>
    </div>
  );
}

function MediaCard({ item, onSelect }) {
  return (
    <article className="overflow-hidden rounded-none border border-[#ead2b5] bg-slate-50 hover:border-[#8b4f24] transition-colors">
      <img className="h-44 w-full object-cover" src={item.url} alt={item.alt || item.originalName || 'Uploaded media'} />
      <div className="p-4">
        <p className="truncate text-sm font-bold text-[#2a170f]">{item.alt || item.originalName || 'Uploaded image'}</p>
        <p className="mt-1 text-xs text-slate-500">{item.width}x{item.height} | {Math.round((item.bytes || 0) / 1024)} KB</p>
        <div className="mt-3 flex gap-2">
          <button
            type="button"
            onClick={() => onSelect?.(item.url)}
            className="flex-1 inline-flex items-center justify-center gap-2 rounded-none bg-[#2a170f] px-4 py-2 text-xs font-black text-white transition hover:bg-[#1a0f0a]"
          >
            <ImagePlus size={13} /> Use in Product
          </button>
          <a
            className="inline-flex items-center justify-center gap-2 rounded-none bg-white px-4 py-2 text-xs font-black text-slate-700 ring-1 ring-[#ead2b5] hover:bg-[#f7efe2]"
            href={item.url}
            target="_blank"
            rel="noreferrer"
          >
            <Link2 size={13} /> Open
          </a>
        </div>
      </div>
    </article>
  );
}