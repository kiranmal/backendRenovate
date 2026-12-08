import { cropStyles, imageUrl } from '../hooks/useContent.js';

const FOCUS = [['Top', '50% 0%'], ['Left', '0% 50%'], ['Center', '50% 50%'], ['Right', '100% 50%'], ['Bottom', '50% 100%']];
const RATIOS = [
  ['4/3', 'Landscape 4:3 (website default)'],
  ['3/2', 'Landscape 3:2'],
  ['1/1', 'Square'],
  ['3/4', 'Portrait 3:4'],
  ['2/3', 'Portrait 2:3'],
  ['16/9', 'Wide 16:9'],
  ['auto', 'Original shape (no crop at all)'],
];
const clamp = (n) => Math.max(0, Math.min(100, n));

/**
 * Lets the client decide how a picture is cut:
 *   - box shape, "fill & crop" or "show whole picture"
 *   - which part to keep (click on the picture or use Top / Left / Center / Right / Bottom)
 * value = { fit, pos, ratio }  ·  onChange(partial)
 */
export default function CropEditor({ src, value = {}, onChange }) {
  const fit = value.fit === 'contain' ? 'contain' : 'cover';
  const ratio = value.ratio || '4/3';
  const pos = /^\d{1,3}(\.\d+)?% \d{1,3}(\.\d+)?%$/.test(value.pos || '') ? value.pos : '50% 50%';
  const [px, py] = pos.split(' ').map(parseFloat);
  const c = cropStyles({ fit, ratio, pos });
  const canFocus = ratio !== 'auto' && fit === 'cover';
  const url = imageUrl(src);

  const pick = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    onChange({ pos: `${Math.round(clamp(((e.clientX - r.left) / r.width) * 100))}% ${Math.round(clamp(((e.clientY - r.top) / r.height) * 100))}%` });
  };

  const sel = { width: '100%', padding: '.5rem .6rem', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface)', color: 'inherit' };
  const lab = { fontSize: '.78rem', fontWeight: 600, margin: '0 0 .3rem', display: 'block' };

  return (
    <div style={{ border: '1px solid var(--border)', borderRadius: 10, padding: '1rem', marginBottom: '1rem' }}>
      <div style={{ fontWeight: 700, marginBottom: '.7rem' }}>Picture shape &amp; crop</div>

      <div className="adm-field-row" style={{ marginBottom: '.8rem' }}>
        <div>
          <label style={lab}>Box shape</label>
          <select style={sel} value={ratio} onChange={(e) => onChange({ ratio: e.target.value })}>
            {RATIOS.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
          </select>
        </div>
        <div>
          <label style={lab}>If the picture doesn’t match the box</label>
          <select style={sel} value={fit} disabled={ratio === 'auto'} onChange={(e) => onChange({ fit: e.target.value })}>
            <option value="cover">Fill the box (crop the edges)</option>
            <option value="contain">Show the whole picture (empty space around)</option>
          </select>
        </div>
      </div>

      {url ? (
        <div style={{ display: 'flex', gap: '1.2rem', flexWrap: 'wrap', alignItems: 'flex-start' }}>
          {canFocus && (
            <div style={{ flex: '1 1 220px', maxWidth: 300 }}>
              <label style={lab}>Click the part of the picture you want to keep</label>
              <div onClick={pick} style={{ position: 'relative', cursor: 'crosshair', lineHeight: 0, borderRadius: 6, overflow: 'hidden', border: '1px solid var(--border)' }}>
                <img src={url} alt="" style={{ width: '100%', display: 'block' }} draggable={false} />
                <span style={{ position: 'absolute', left: `${px}%`, top: `${py}%`, width: 22, height: 22, margin: '-11px 0 0 -11px', borderRadius: '50%', border: '3px solid #fff', background: 'rgba(200,60,40,.85)', boxShadow: '0 0 0 1px rgba(0,0,0,.5)', pointerEvents: 'none' }} />
              </div>
              <div style={{ display: 'flex', gap: '.35rem', flexWrap: 'wrap', marginTop: '.5rem' }}>
                {FOCUS.map(([l, p]) => (
                  <button key={l} type="button" className={`adm-btn adm-btn-sm${pos === p ? ' adm-btn-primary' : ''}`} onClick={() => onChange({ pos: p })}>{l}</button>
                ))}
              </div>
            </div>
          )}
          <div style={{ flex: '1 1 200px', maxWidth: 260 }}>
            <label style={lab}>How it will look on the website</label>
            <div style={{ ...c.thumb, overflow: 'hidden', borderRadius: 4, border: '1px solid var(--border)', background: c.thumb.background || 'var(--surface-2)' }}>
              <img src={url} alt="" style={{ width: '100%', height: '100%', ...c.img }} />
            </div>
          </div>
        </div>
      ) : (
        <div className="adm-muted" style={{ fontSize: '.85rem' }}>Add a picture first, then choose how it is cropped.</div>
      )}
    </div>
  );
}
