import { fortaleza } from '../utils/validators.js';

const NIVELES = {
  debil: { txt: 'Débil', n: 1 },
  intermedia: { txt: 'Intermedia', n: 2 },
  fuerte: { txt: 'Fuerte', n: 3 },
};

export default function StrengthBar({ password }) {
  if (!password) return null;
  const f = fortaleza(password);
  const { txt, n } = NIVELES[f];
  return (
    <div className={`strength ${f}`} aria-live="polite">
      <div className="bars">
        {[1, 2, 3].map((i) => <span key={i} className={i <= n ? 'on' : ''}></span>)}
      </div>
      <small>Fortaleza: <b>{txt}</b></small>
    </div>
  );
}
