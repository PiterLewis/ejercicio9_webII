// src/index.js — Punto de entrada del servidor
import app from './app.js';
import prisma from './config/prisma.js';

const PORT = process.env.PORT || 3000;

const startServer = async () => {
  try {
    // Verificar conexión con la base de datos
    await prisma.$queryRaw`SELECT 1`;
    console.log('Conectado a Supabase PostgreSQL');

    const server = app.listen(PORT, () => {
      console.log(`Servidor corriendo en http://localhost:${PORT}`);
      console.log(`Swagger disponible en http://localhost:${PORT}/api-docs`);
    });

    // Cerrar conexión de Prisma al terminar el proceso
    const shutdown = async () => {
      await prisma.$disconnect();
      server.close();
      process.exit(0);
    };

    process.on('SIGINT', shutdown);
    process.on('SIGTERM', shutdown);
  } catch (err) {
    console.error('Error al conectar con la base de datos:', err);
    process.exit(1);
  }
};

startServer();
