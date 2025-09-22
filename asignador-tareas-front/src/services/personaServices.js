// src/services/personaService.js
import axios from 'axios';

// URL base - cambia esto por tu URL de Render cuando esté desplegada
const API_BASE_URL = 'http://localhost:8080/';

// Crear instancia de axios con configuración base
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Interceptor para manejar errores globalmente
api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error('Error en la API:', error);
    return Promise.reject(error);
  }
);

const personaService = {
  // Obtener todas las personas - GET /personas
  async obtenerTodasLasPersonas() {
    try {
      const response = await api.get('/persona');
      console.log(response.data);
      return response.data;
    } catch (error) {
      throw new Error(`Error al obtener personas: ${error.message}`);
    }
  },

  // Obtener persona por ID - GET /personas/{id}
  async obtenerPersonaPorId(id) {
    try {
      const response = await api.get(`/persona/${id}`);
      return response.data;
    } catch (error) {
      throw new Error(`Error al obtener persona con ID ${id}: ${error.message}`);
    }
  },

  // Crear nueva persona - POST /personas
  async crearPersona(persona) {
    try {
      const response = await api.post('/persona', persona);
      return response.data;
    } catch (error) {
      throw new Error(`Error al crear persona: ${error.message}`);
    }
  },

  // Actualizar persona - PUT /personas/{id}
  async actualizarPersona(id, persona) {
    try {
      const response = await api.put(`/persona/${id}`, persona);
      return response.data;
    } catch (error) {
      throw new Error(`Error al actualizar persona: ${error.message}`);
    }
  },

  // Eliminar persona - DELETE /personas/{id}
  async eliminarPersona(id) {
    try {
      await api.delete(`/persona/${id}`);
      return true;
    } catch (error) {
      throw new Error(`Error al eliminar persona: ${error.message}`);
    }
  },

  // Asignar grupo - POST /personas/{id1}/asignar/{id2}
  async asignarGrupo(id1, id2) {
    try {
      const response = await api.post(`/persona/${id1}/asignar/${id2}`);
      return response.data;
    } catch (error) {
      throw new Error(`Error al asignar grupo: ${error.message}`);
    }
  }
};

export default personaService;