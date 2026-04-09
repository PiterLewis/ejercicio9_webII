// src/middleware/error.middleware.js — Manejador global de errores
export const errorMiddleware = (err, req, res, next) => {
  console.error(err);

  // Errores de Prisma
  if (err.code === 'P2002') {
    return res.status(409).json({
      error: true,
      message: 'Ya existe un registro con ese valor único'
    });
  }

  if (err.code === 'P2025') {
    return res.status(404).json({
      error: true,
      message: 'Registro no encontrado'
    });
  }

  res.status(err.status || 500).json({
    error: true,
    message: err.message || 'Error interno del servidor'
  });
};
