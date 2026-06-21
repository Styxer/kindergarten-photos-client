import React, { useState } from 'react';
import { registerChild, ChildProfile } from '../api';

interface Props {
  onChildReady: (child: ChildProfile) => void;
}

export default function ChildSetup({ onChildReady }: Props) {
  const [name, setName] = useState('');
  const [photoUrls, setPhotoUrls] = useState<string[]>([]);
  const [urlInput, setUrlInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const addPhotoUrl = () => {
    if (urlInput.trim()) {
      setPhotoUrls(prev => [...prev, urlInput.trim()]);
      setUrlInput('');
    }
  };

  const removePhoto = (index: number) => {
    setPhotoUrls(prev => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = async () => {
    if (!name.trim()) { setError('Please enter your child\'s name.'); return; }
    if (photoUrls.length < 2) { setError('Please add at least 2 reference photo URLs.'); return; }

    setLoading(true);
    setError('');
    try {
      const response = await registerChild(name, photoUrls);
      onChildReady(response.data);
    } catch (e: any) {
      setError(e.response?.data || 'Failed to register child. Is Azure Face API configured?');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card">
      <h2>Set Up Your Child's Profile</h2>
      <p>Add your child's name and a few photo URLs so we can recognize them.</p>

      <input
        className="input"
        placeholder="Child's name"
        value={name}
        onChange={e => setName(e.target.value)}
      />

      <div className="reference-photos">
        {photoUrls.map((url, i) => (
          <div className="reference-photo" key={i}>
            <img src={url} alt={`ref ${i}`} onError={e => (e.currentTarget.style.opacity = '0.3')} />
            <button onClick={() => removePhoto(i)}>x</button>
          </div>
        ))}
      </div>

      <div style={{ display: 'flex', gap: '8px', marginBottom: '16px' }}>
        <input
          className="input"
          style={{ marginBottom: 0 }}
          placeholder="Paste a photo URL (Facebook photo link)"
          value={urlInput}
          onChange={e => setUrlInput(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && addPhotoUrl()}
        />
        <button className="btn btn-secondary" style={{ width: 'auto' }} onClick={addPhotoUrl}>
          Add
        </button>
      </div>

      <button className="btn btn-success" onClick={handleSubmit} disabled={loading}>
        {loading ? 'Processing...' : 'Continue'}
      </button>
      {error && <p className="error">{error}</p>}
    </div>
  );
}
