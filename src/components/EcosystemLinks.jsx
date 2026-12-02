import { Link, useLocation } from 'react-router-dom';
import { projects } from '../data/projects';

export default function EcosystemLinks() {
  const { pathname } = useLocation();
  if (pathname === '/contact' || pathname === '/locked-demo') return null;
  const project = projects.find(item => item.path === pathname);
  const source = project?.id || (pathname === '/orqevia/agents' ? 'orqevia' : 'authority-engine');
  return <section className="ecosystem-section" aria-labelledby="ecosystem-title">
    <div className="ecosystem-heading"><div><p className="eyebrow">One connected body of work</p><h2 id="ecosystem-title">Continue the journey.</h2></div><p>See how professional experience, learning and the projects fit together.</p></div>
    <div className="ecosystem-conversation"><Link to="/cinematic" className="premium-button">Explore the cinematic journey <span aria-hidden="true">↗</span></Link><Link to="/evidence" className="ghost-button px-6 py-3">Inspect the evidence</Link><Link to={`/contact?source=${source}`} className="ghost-button px-6 py-3">Discuss a useful connection</Link></div>
  </section>;
}
