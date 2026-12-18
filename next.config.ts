import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Sin esto, Turbopack sube buscando lockfiles y se topa con uno suelto en
  // C:\Users\Oscar, fuera del repositorio.
  turbopack: { root: __dirname },

  // `next dev` escribe AGENTS.md y CLAUDE.md en la raíz en cada arranque.
  // No los queremos en el repositorio, y borrarlos sin desactivar esto solo
  // los devuelve al siguiente arranque.
  agentRules: false,
};

export default nextConfig;
