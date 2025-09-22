// src/components/PersonasList.jsx
import { useState, useEffect } from 'react';
import personaService from '../services/personaServices';
import './PersonasList.css';

const PersonasList = () => {
  const [personas, setPersonas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Cargar personas al montar el componente
  useEffect(() => {
    cargarPersonas();
  }, []);

  const cargarPersonas = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await personaService.obtenerTodasLasPersonas();
      setPersonas(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleRecargar = () => {
    cargarPersonas();
  };

  // Calcular estadísticas
  const totalPersonas = personas.length;
  const personasAsignadas = personas.filter(persona => persona.fueAsignado).length;
  const personasDisponibles = totalPersonas - personasAsignadas;

  if (loading) {
    return (
      <div className="container">
        <div className="loading">
          <div className="spinner"></div>
          <p>Cargando personas...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container">
        <div className="error">
          <h3>❌ Error</h3>
          <p>{error}</p>
          <button onClick={handleRecargar} className="btn btn-primary">
            Reintentar
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <header className="header">
        <h1>👥 Lista de Personas</h1>
        <p>Sistema de gestión de personas y asignación a grupos</p>
      </header>

      <div className="controls">
        <button onClick={handleRecargar} className="btn btn-primary">
          🔄 Recargar
        </button>
      </div>

      {/* Estadísticas */}
      <div className="stats">
        <div className="stat-card">
          <div className="stat-number">{totalPersonas}</div>
          <div className="stat-label">Total</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">{personasDisponibles}</div>
          <div className="stat-label">Disponibles</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">{personasAsignadas}</div>
          <div className="stat-label">Asignadas</div>
        </div>
      </div>

      {/* Lista de personas */}
      {personas.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">📝</div>
          <h3>No hay personas registradas</h3>
          <p>Agrega personas a través de la API para verlas aquí</p>
        </div>
      ) : (
        <div className="personas-grid">
          {personas.map((persona) => (
            <PersonaCard key={persona.id} persona={persona} />
          ))}
        </div>
      )}
    </div>
  );
};

// Componente para cada tarjeta de persona
const PersonaCard = ({ persona }) => {
  return (
    <div className={`persona-card ${persona.fueAsignado ? 'asignada' : 'disponible'}`}>
      <div className="persona-header">
        <div className="persona-info-main">
          <h3 className="persona-nombre">
            {persona.nombre || 'Sin nombre'}
          </h3>
          <span className="persona-id">ID: {persona.id}</span>
        </div>
        <span className={`status-badge ${persona.fueAsignado ? 'status-asignada' : 'status-disponible'}`}>
          {persona.fueAsignado ? 'Asignada' : 'Disponible'}
        </span>
      </div>
      
      <div className="persona-details">
        <div className="detail-item">
          <span className="detail-icon">
            {persona.fueAsignado ? '✅' : '🟢'}
          </span>
          <span className="detail-text">
            {persona.fueAsignado ? 'Ya asignada a un grupo' : 'Disponible para asignación'}
          </span>
        </div>
        
        {persona.email && (
          <div className="detail-item">
            <span className="detail-icon">📧</span>
            <span className="detail-text">{persona.email}</span>
          </div>
        )}
        
        {persona.telefono && (
          <div className="detail-item">
            <span className="detail-icon">📱</span>
            <span className="detail-text">{persona.telefono}</span>
          </div>
        )}
        
        {persona.descripcion && (
          <div className="detail-item">
            <span className="detail-icon">📄</span>
            <span className="detail-text">{persona.descripcion}</span>
          </div>
        )}
      </div>
    </div>
  );
};

export default PersonasList;