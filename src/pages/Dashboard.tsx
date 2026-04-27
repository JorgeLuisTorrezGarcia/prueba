import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../utils/api';
import { MainNavbar } from '../components/layout/MainNavbar';

export const Dashboard: React.FC = () => {
  const [owned, setOwned] = useState<any[]>([]);
  const [shared, setShared] = useState<any[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    cargarDiagramas();
  }, []);

  const cargarDiagramas = async () => {
    try {
      const res = await api.get('/diagrams');
      setOwned(res.data.owned);
      setShared(res.data.sharedWithMe);
    } catch (e) {
      console.error(e);
    }
  };

  const handleCreateNew = async () => {
    try {
      const res = await api.post('/diagrams', { name: 'Diagrama Nuevo' });
      navigate(`/d/${res.data.id}`);
    } catch (error) {
      alert("Error al crear diagrama");
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm("¿Seguro que deseas eliminar el diagrama permanentemente?")) return;
    try {
      await api.delete(`/diagrams/${id}`);
      cargarDiagramas();
    } catch (error) {
      alert('Error eliminando');
    }
  };

  return (
    <div className="app-layout" style={{ background: 'var(--brown-bg)', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <MainNavbar />
      <main style={{ flex: 1, padding: '40px', maxWidth: '1200px', margin: '0 auto', width: '100%' }}>
        <section style={{ marginBottom: '50px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
            <h3 style={{ color: 'var(--brown-dark)', fontSize: '24px', margin: 0, fontWeight: 700 }}>Mis Diagramas</h3>
            <button 
              onClick={handleCreateNew}
              style={{ 
                padding: '10px 24px', 
                background: 'var(--accent)', 
                color: 'var(--text-invert)', 
                border: 'none', 
                borderRadius: '6px', 
                cursor: 'pointer', 
                fontWeight: 600,
                transition: 'all 0.2s',
                boxShadow: '0 4px 6px -1px rgba(141, 110, 99, 0.25)'
              }}
              onMouseOver={(e) => e.currentTarget.style.background = 'var(--brown-main)'}
              onMouseOut={(e) => e.currentTarget.style.background = 'var(--accent)'}
            >
              + Nuevo Diagrama
            </button>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '24px' }}>
            {owned.map(d => (
              <div key={d.id} className="card" style={{ 
                background: 'var(--brown-main)', 
                padding: '24px', 
                borderRadius: '12px', 
                border: '1px solid var(--border)',
                transition: 'transform 0.2s, box-shadow 0.2s',
                cursor: 'pointer',
                color: 'var(--text-invert)'
              }}
              onClick={() => navigate(`/d/${d.id}`)}
              onMouseOver={(e) => {
                e.currentTarget.style.transform = 'translateY(-4px)';
                e.currentTarget.style.boxShadow = '0 10px 20px -10px rgba(109,76,65,0.25)';
                e.currentTarget.style.borderColor = 'var(--accent-border)';
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = 'none';
                e.currentTarget.style.borderColor = 'var(--border)';
              }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
                  <h4 style={{ margin: 0, fontSize: '18px', color: 'var(--brown-bg)' }}>{d.name}</h4>
                  <button 
                    onClick={(e) => { e.stopPropagation(); handleDelete(d.id); }}
                    style={{ background: 'transparent', border: 'none', color: 'var(--brown-light)', cursor: 'pointer', padding: '4px' }}
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="3 6 5 6 21 6"></polyline>
                      <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                    </svg>
                  </button>
                </div>
                <p style={{ fontSize: '13px', color: 'var(--brown-light)', marginBottom: '0' }}>
                  Actualizado {new Date(d.updatedAt).toLocaleDateString()}
                </p>
              </div>
            ))}
            {owned.length === 0 && (
              <div style={{ gridColumn: '1/-1', textAlign: 'center', padding: '60px', background: 'rgba(109,76,65,0.07)', borderRadius: '12px', border: '2px dashed var(--border)' }}>
                <p style={{ color: 'var(--brown-light)', fontSize: '16px' }}>No tienes diagramas creados aún.</p>
              </div>
            )}
          </div>
        </section>
        <section>
          <h3 style={{ color: 'var(--brown-dark)', fontSize: '20px', marginBottom: '24px', fontWeight: 700 }}>Compartidos Conmigo</h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '24px' }}>
            {shared.map(d => (
              <div key={d.id} style={{ 
                background: 'var(--brown-main)', 
                padding: '24px', 
                borderRadius: '12px', 
                border: '1px solid var(--border)',
                cursor: 'pointer',
                color: 'var(--text-invert)'
              }}
              onClick={() => navigate(`/d/${d.id}`)}
              >
                <div style={{ marginBottom: '16px' }}>
                  <h4 style={{ margin: '0 0 4px 0', fontSize: '18px', color: 'var(--brown-bg)' }}>{d.name}</h4>
                  <p style={{ fontSize: '13px', color: 'var(--brown-light)', margin: 0 }}>De: {d.owner.name}</p>
                </div>
                <div style={{ display: 'flex', gap: '8px' }}>
                  <span style={{ fontSize: '11px', padding: '4px 10px', background: 'var(--brown-bg)', color: 'var(--brown-dark)', borderRadius: '100px', border: '1px solid var(--border)' }}>
                    {d.role}
                  </span>
                  {d.permissions.canEdit && (
                    <span style={{ fontSize: '11px', padding: '4px 10px', background: 'rgba(16, 185, 129, 0.1)', color: '#10b981', borderRadius: '100px', border: '1px solid rgba(16, 185, 129, 0.2)' }}>
                      Editor
                    </span>
                  )}
                </div>
              </div>
            ))}
            {shared.length === 0 && (
              <div style={{ gridColumn: '1/-1', padding: '24px', color: 'var(--brown-light)', fontSize: '14px', fontStyle: 'italic' }}>
                No hay diagramas compartidos contigo.
              </div>
            )}
          </div>
        </section>
      </main>
    </div>
  );
};
