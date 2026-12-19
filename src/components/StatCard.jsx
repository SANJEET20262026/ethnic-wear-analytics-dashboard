import React from 'react';
export default function StatCard({title,value,change,icon:Icon,accent}){return <article className="stat-card"><div className="stat-top"><span>{title}</span><span className={`stat-icon ${accent}`}><Icon size={18}/></span></div><strong>{value}</strong><small className="positive">↗ {change} <span>vs previous period</span></small></article>}
