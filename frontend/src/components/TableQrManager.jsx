import React, { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import QRCode from 'qrcode';
import { Html5Qrcode } from 'html5-qrcode';

export default function TableQrManager({ tables = [] }) {
  const navigate = useNavigate();
  const [selectedCode, setSelectedCode] = useState(tables[0]?.code || 'T-01');
  const [qrDataUrl, setQrDataUrl] = useState('');
  const [scanning, setScanning] = useState(false);
  const [scanError, setScanError] = useState('');
  const scannerRef = useRef(null);
  const readerId = 'dineflow-qr-reader';

  const tableUrl = `${window.location.origin}/menu?table=${encodeURIComponent(selectedCode)}`;

  useEffect(() => {
    if (!selectedCode) return;
    QRCode.toDataURL(tableUrl, { width: 220, margin: 2 })
      .then(setQrDataUrl)
      .catch(() => setQrDataUrl(''));
  }, [selectedCode, tableUrl]);

  const stopScanner = async () => {
    const inst = scannerRef.current;
    scannerRef.current = null;
    if (inst) {
      try {
        if (inst.isScanning) await inst.stop();
        await inst.clear();
      } catch (_) {}
    }
    setScanning(false);
  };

  const startScanner = async () => {
    setScanError('');
    if (scanning) return;
    setScanning(true);

    try {
      const html5Qr = new Html5Qrcode(readerId);
      scannerRef.current = html5Qr;

      await html5Qr.start(
        { facingMode: 'environment' },
        { fps: 10, qrbox: { width: 220, height: 220 } },
        async (decodedText) => {
          await stopScanner();
          try {
            const parsed = new URL(decodedText);
            const tableParam = parsed.searchParams.get('table');
            if (tableParam) {
              navigate(`/menu?table=${encodeURIComponent(tableParam)}`);
              return;
            }
          } catch (_) {}
          navigate(`/menu?table=${encodeURIComponent(decodedText.trim())}`);
        },
        () => {}
      );
    } catch (err) {
      setScanError(err?.message || 'Camera permission or HTTPS/localhost required');
      setScanning(false);
    }
  };

  useEffect(() => {
    return () => {
      stopScanner();
    };
  }, []);

  const downloadQr = () => {
    if (!qrDataUrl) return;
    const link = document.createElement('a');
    link.href = qrDataUrl;
    link.download = `QR-${selectedCode}.png`;
    link.click();
  };

  return (
    <div className="grid">
      <div className="card">
        <h3>Generate Table QR</h3>
        <select value={selectedCode} onChange={(e) => setSelectedCode(e.target.value)}>
          {(tables.length ? tables : [{ code: 'T-01' }, { code: 'T-02' }, { code: 'T-03' }]).map(
            (t) => (
              <option key={t._id || t.code} value={t.code}>
                {t.code}
              </option>
            )
          )}
        </select>

        {qrDataUrl && (
          <div style={{ textAlign: 'center', margin: '12px 0' }}>
            <img src={qrDataUrl} alt={`QR for ${selectedCode}`} style={{ borderRadius: 12 }} />
            <p style={{ fontSize: '0.85rem', wordBreak: 'break-all' }}>{tableUrl}</p>
            <div style={{ display: 'flex', gap: 8, justifyContent: 'center', flexWrap: 'wrap' }}>
              <button className="btn btn-sm" type="button" onClick={downloadQr}>
                Download PNG
              </button>
              <button className="btn btn-sm" type="button" onClick={() => window.print()}>
                Print
              </button>
            </div>
          </div>
        )}
      </div>

      <div className="card">
        <h3>Scan Table QR</h3>
        <div id={readerId} style={{ width: '100%', minHeight: 220, marginBottom: 10 }} />
        {scanError && <p style={{ color: '#dc2626', fontWeight: 600 }}>{scanError}</p>}
        {!scanning ? (
          <button className="btn" type="button" onClick={startScanner}>
            Start Camera Scanner
          </button>
        ) : (
          <button className="btn btn-danger" type="button" onClick={stopScanner}>
            Stop Scanner
          </button>
        )}
      </div>
    </div>
  );
}
