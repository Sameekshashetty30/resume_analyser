import React, { useState, useRef, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

export default function UploadPage() {
  const [file, setFile] = useState(null);
  const [dragging, setDragging] = useState(false);
  const [jobDesc, setJobDesc] = useState('');
  const [mode, setMode] = useState('analyze'); // 'analyze' | 'match'
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [loadingMsg, setLoadingMsg] = useState('');
  const fileRef = useRef();
  const navigate = useNavigate();

  const messages = [
    'Extracting resume text…',
    'Contacting Gemini AI…',
    'Parsing skills and experience…',
    'Calculating ATS score…',
    'Generating insights…',
  ];

  const handleFile = (f) => {
    if (!f) return;
    if (f.type !== 'application/pdf') { setError('Please upload a PDF file.'); return; }
    if (f.size > 10 * 1024 * 1024) { setError('File too large (max 10MB).'); return; }
    setFile(f);
    setError('');
  };

  const onDrop = useCallback((e) => {
    e.preventDefault();
    setDragging(false);
    const f = e.dataTransfer.files[0];
    handleFile(f);
  }, []);

  const onDragOver = (e) => { e.preventDefault(); setDragging(true); };
  const onDragLeave = () => setDragging(false);

  const handleSubmit = async () => {
    if (!file) { setError('Please upload a resume PDF.'); return; }
    if (mode === 'match' && !jobDesc.trim()) { setError('Please paste a job description.'); return; }

    setLoading(true);
    setError('');

    let msgIdx = 0;
    setLoadingMsg(messages[0]);
    const interval = setInterval(() => {
      msgIdx = (msgIdx + 1) % messages.length;
      setLoadingMsg(messages[msgIdx]);
    }, 1800);

    try {
      const formData = new FormData();
      formData.append('resume', file);
      if (mode === 'match') formData.append('jobDescription', jobDesc);

      const endpoint = mode === 'match' ? '/api/match' : '/api/analyze';
      const res = await fetch(endpoint, { method: 'POST', body: formData });
      const data = await res.json();

      if (!res.ok) throw new Error(data.error || 'Analysis failed');

      clearInterval(interval);
      navigate('/results', { state: { data, mode } });
    } catch (err) {
      clearInterval(interval);
      setError(err.message);
      setLoading(false);
    }
  };

  return (
    <div style={{ minHeight: '100vh', padding: '120px 24px 60px', position: 'relative', zIndex: 1, maxWidth: 860, margin: '0 auto' }}>
      <div className="orb" style={{ width: 400, height: 400, background: 'rgba(99,102,241,0.1)', top: '5%', right: '-10%' }} />

      <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
        <span className="pill pill-primary" style={{ marginBottom: 16, display: 'inline-block' }}>Upload</span>
        <h1 style={{ fontSize: 'clamp(2rem, 5vw, 3.2rem)', fontWeight: 800, marginBottom: 12 }}>
          Analyze Your <span className="gradient-text">Resume</span>
        </h1>
        <p style={{ color: 'var(--text-secondary)', marginBottom: 40, fontSize: '1rem' }}>
          Upload your resume PDF and choose an analysis mode below.
        </p>
      </motion.div>

      {/* Mode Toggle */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.1 }}
        style={{ display: 'flex', gap: 12, marginBottom: 32, flexWrap: 'wrap' }}>
        {[
          { id: 'analyze', label: '⚡ Full Analysis', desc: 'ATS score, skills, insights' },
          { id: 'match', label: '🎯 Job Match', desc: 'Compare with job description' },
        ].map(m => (
          <button key={m.id} onClick={() => setMode(m.id)}
            style={{
              flex: 1, minWidth: 180, padding: '16px 20px', borderRadius: 'var(--radius-md)', cursor: 'pointer',
              border: mode === m.id ? '1px solid rgba(99,102,241,0.6)' : '1px solid var(--border)',
              background: mode === m.id ? 'rgba(99,102,241,0.12)' : 'var(--bg-card)',
              backdropFilter: 'blur(10px)', transition: 'all 0.3s', textAlign: 'left',
              boxShadow: mode === m.id ? '0 0 24px rgba(99,102,241,0.2)' : 'none',
            }}>
            <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, marginBottom: 4, color: mode === m.id ? '#a5b4fc' : 'var(--text-primary)' }}>{m.label}</div>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{m.desc}</div>
          </button>
        ))}
      </motion.div>

      {/* Drop Zone */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.2 }}>
        <div
          onClick={() => fileRef.current.click()}
          onDrop={onDrop} onDragOver={onDragOver} onDragLeave={onDragLeave}
          style={{
            border: `2px dashed ${dragging ? 'var(--accent-primary)' : file ? 'var(--accent-emerald)' : 'var(--border)'}`,
            borderRadius: 'var(--radius-lg)', padding: '52px 32px', textAlign: 'center',
            cursor: 'pointer', transition: 'all 0.3s',
            background: dragging ? 'rgba(99,102,241,0.06)' : file ? 'rgba(16,185,129,0.04)' : 'rgba(255,255,255,0.02)',
            backdropFilter: 'blur(10px)',
            boxShadow: dragging ? '0 0 40px rgba(99,102,241,0.15)' : 'none',
          }}>
          <input ref={fileRef} type="file" accept=".pdf" style={{ display: 'none' }} onChange={e => handleFile(e.target.files[0])} />

          <AnimatePresence mode="wait">
            {file ? (
              <motion.div key="file" initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}>
                <div style={{ fontSize: 48, marginBottom: 12 }}>✅</div>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.1rem', fontWeight: 700, color: 'var(--accent-emerald)', marginBottom: 8 }}>{file.name}</div>
                <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>{(file.size / 1024).toFixed(1)} KB · Click to change</div>
              </motion.div>
            ) : (
              <motion.div key="empty" initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}>
                <div style={{ fontSize: 52, marginBottom: 16, filter: 'drop-shadow(0 0 16px rgba(99,102,241,0.4))' }}>📄</div>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.1rem', fontWeight: 700, marginBottom: 8 }}>
                  Drop your resume here
                </div>
                <div style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                  or <span style={{ color: 'var(--accent-primary)' }}>click to browse</span> · PDF only · Max 10MB
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>

      {/* Job Description */}
      <AnimatePresence>
        {mode === 'match' && (
          <motion.div
            initial={{ opacity: 0, height: 0, marginTop: 0 }}
            animate={{ opacity: 1, height: 'auto', marginTop: 24 }}
            exit={{ opacity: 0, height: 0, marginTop: 0 }}
            transition={{ duration: 0.4 }}
          >
            <label style={{ display: 'block', marginBottom: 10, fontWeight: 600, fontSize: '0.95rem' }}>
              Job Description <span style={{ color: 'var(--accent-rose)' }}>*</span>
            </label>
            <textarea
              value={jobDesc}
              onChange={e => setJobDesc(e.target.value)}
              placeholder="Paste the full job description here…"
              rows={7}
              style={{
                width: '100%', padding: '16px 18px', borderRadius: 'var(--radius-md)',
                background: 'rgba(255,255,255,0.03)', border: '1px solid var(--border)',
                color: 'var(--text-primary)', fontFamily: 'var(--font-body)', fontSize: '0.9rem',
                resize: 'vertical', outline: 'none', lineHeight: 1.6, transition: 'border-color 0.3s',
              }}
              onFocus={e => e.target.style.borderColor = 'rgba(99,102,241,0.5)'}
              onBlur={e => e.target.style.borderColor = 'var(--border)'}
            />
            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: 6 }}>
              {jobDesc.length} characters
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Error */}
      <AnimatePresence>
        {error && (
          <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
            style={{ marginTop: 20, padding: '14px 18px', borderRadius: 'var(--radius-sm)', background: 'rgba(244,63,94,0.1)', border: '1px solid rgba(244,63,94,0.25)', color: '#fda4af', fontSize: '0.9rem' }}>
            ⚠️ {error}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Submit */}
      <motion.div style={{ marginTop: 28 }} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}>
        <button className="btn-primary" onClick={handleSubmit} disabled={loading}
          style={{ width: '100%', justifyContent: 'center', padding: '18px', fontSize: '1rem' }}>
          {loading ? (
            <>
              <div className="spinner" style={{ width: 20, height: 20 }} />
              <span style={{ marginLeft: 10 }}>{loadingMsg}</span>
            </>
          ) : (
            <>{mode === 'match' ? '🎯 Match Resume to Job' : '⚡ Analyze My Resume'}</>
          )}
        </button>
      </motion.div>

      {/* Loading overlay */}
      <AnimatePresence>
        {loading && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            style={{ position: 'fixed', inset: 0, zIndex: 200, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', background: 'rgba(5,8,22,0.85)', backdropFilter: 'blur(12px)' }}>
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
              style={{ width: 80, height: 80, borderRadius: '50%', border: '3px solid rgba(99,102,241,0.2)', borderTop: '3px solid var(--accent-primary)', marginBottom: 28 }}
            />
            <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.3rem', fontWeight: 700, marginBottom: 10 }}>AI is thinking…</div>
            <motion.div
              key={loadingMsg}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}
            >{loadingMsg}</motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
