import path from "node:path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // W folderze nadrzędnym leży obcy package-lock.json, przez co Next
  // uznawał go za katalog główny projektu i błędnie zbierał pliki do
  // deployu. Wskazujemy katalog wprost.
  outputFileTracingRoot: path.resolve(__dirname),
};

export default nextConfig;
