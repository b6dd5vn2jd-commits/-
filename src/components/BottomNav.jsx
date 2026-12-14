const paths={projects:<><rect x="3" y="7" width="18" height="14" rx="3"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 13h18M10 13v2h4v-2"/></>,lab:<><path d="m8 6-6 6 6 6m8-12 6 6-6 6M14 4l-4 16"/></>,home:<><rect x="3" y="3" width="8" height="8" rx="2"/><rect x="13" y="3" width="8" height="8" rx="2"/><rect x="3" y="13" width="8" height="8" rx="2"/><rect x="13" y="13" width="8" height="8" rx="2"/></>,review:<><path d="M20 7v5h-5M4 17v-5h5"/><path d="M5 8a8 8 0 0 1 13-3l2 7M4 12l2 7a8 8 0 0 0 13-3"/></>,settings:<><circle cx="12" cy="12" r="3"/><path d="M12 2v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2"/><circle cx="12" cy="12" r="8"/></>};
export function NavIcon({name}){return <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">{paths[name]}</svg>}
export default function BottomNav({currentPage,onNavigate,reviewCount=0}){
 return <nav className="bottom-nav" aria-label="Навигация">
  <div className="sidebar-brand"><span className="brand-mark">Py<span>.</span></span><div><strong>PyLearn</strong><small>Python Academy</small></div></div>
  <div className="nav-links">{[['home','Курс'],['projects','Проекты'],['lab','Lab'],['review','Повтор'],['settings','Профиль']].map(([id,label])=><button key={id} className={currentPage===id?'active':''} aria-current={currentPage===id?'page':undefined} onClick={()=>onNavigate(id)}><NavIcon name={id}/><span>{label}</span>{id==='review'&&reviewCount>0&&<b className="nav-count">{reviewCount}</b>}</button>)}</div>
  <div className="sidebar-footer"><span className="live-dot"/>Локальный прогресс <small>Учись в своём темпе</small></div>
 </nav>
}
