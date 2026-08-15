import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  COMMUNITY_CATEGORIES,
  COMMUNITY_LIMIT,
  COMMUNITY_MODERATION,
  COMMUNITY_NOTICE,
  REACTIONS,
  REPORT_REASONS,
} from '../data/community';
import { scanSensitive } from '../engine/sensitiveFilter';
import { usePulso } from '../state/store';
import type { CommunityCategory, ReportReason } from '../state/types';

export function Comunidad() {
  const navigate = useNavigate();
  const { state, acceptCommunity, addPost, react, report } = usePulso();
  const [category, setCategory] = useState<CommunityCategory>('reflexion');
  const [body, setBody] = useState('');
  const [error, setError] = useState('');
  const [reportFor, setReportFor] = useState<string | null>(null);

  if (!state.communityNoticeAccepted) {
    return (
      <div className="stack">
        <section className="card">
          <h1>Antes de participar</h1>
          <p>{COMMUNITY_NOTICE}</p>
          <p className="muted">{COMMUNITY_MODERATION}</p>
          <p className="notice">{COMMUNITY_LIMIT}</p>
          <button className="btn btn-primary btn-block" onClick={acceptCommunity}>
            Entendido, entrar
          </button>
        </section>
      </div>
    );
  }

  function publish(e: FormEvent) {
    e.preventDefault();
    const scan = scanSensitive(body);
    if (scan.blocked) {
      setError(scan.reasons[0]);
      return;
    }
    if (body.trim().length < 8) {
      setError('Escribe un mensaje breve, sin datos identificables.');
      return;
    }
    addPost(category, body.trim());
    setBody('');
    setError('');
  }

  const visible = state.posts.filter((p) => p.status === 'aprobado');

  return (
    <div className="stack">
      <section className="card">
        <h1 style={{ marginTop: 0 }}>Comunidad</h1>
        <p className="muted">
          Participas como {state.alias.icon} {state.alias.name}. No se muestra tu nombre ni tu cargo.
        </p>
        <p className="privacy-chip">{COMMUNITY_MODERATION}</p>
        <Link className="btn btn-danger btn-block" to="/app/apoyo">
          Necesito ayuda
        </Link>
      </section>

      <form className="card" onSubmit={publish}>
        <div className="field">
          <label htmlFor="cat">Categoría</label>
          <select id="cat" value={category} onChange={(e) => setCategory(e.target.value as CommunityCategory)}>
            {COMMUNITY_CATEGORIES.map((c) => (
              <option key={c.id} value={c.id}>
                {c.label}
              </option>
            ))}
          </select>
        </div>
        <div className="field">
          <label htmlFor="msg">Mensaje anónimo</label>
          <textarea id="msg" value={body} onChange={(e) => setBody(e.target.value)} maxLength={500} />
          {error && <p className="error">{error}</p>}
        </div>
        <button className="btn btn-primary btn-block" type="submit">
          Publicar
        </button>
      </form>

      {visible.map((post) => (
        <article className="post" key={post.id}>
          <div className="post-meta">
            <span aria-hidden>{post.aliasIcon}</span>
            {post.alias}
            <span className="muted" style={{ fontWeight: 500 }}>
              · {COMMUNITY_CATEGORIES.find((c) => c.id === post.category)?.label}
            </span>
          </div>
          <p>{post.body}</p>
          <div className="reactions">
            {REACTIONS.map((r) => (
              <button
                key={r.id}
                className={`chip ${state.myReactions[post.id] === r.id ? 'on' : ''}`}
                onClick={() => react(post.id, r.id)}
              >
                {r.label} {post.reactions[r.id] || ''}
              </button>
            ))}
            <button className="chip" onClick={() => setReportFor(post.id)}>
              Reportar
            </button>
          </div>
          {reportFor === post.id && (
            <div style={{ marginTop: 10 }}>
              {REPORT_REASONS.map((r) => (
                <button
                  key={r.id}
                  className="choice"
                  onClick={() => {
                    if (r.id === 'necesito-ayuda') {
                      report(post.id, r.id as ReportReason);
                      navigate('/app/apoyo');
                      return;
                    }
                    report(post.id, r.id);
                    setReportFor(null);
                  }}
                >
                  {r.label}
                </button>
              ))}
            </div>
          )}
        </article>
      ))}
    </div>
  );
}
