// Zentrale Konfiguration, die zur Build-Zeit aus den Vite-Env-Variablen
// gespeist wird. Forks und Eigen-Deployments können diese Werte über
// `VITE_REPO_URL` und Co. überschreiben, ohne Quellcode zu ändern.
//
// In .env / Vercel Settings → Environment Variables setzen:
//   VITE_REPO_URL=https://github.com/<your-org>/openpheme
//   VITE_REPO_LABEL=/openpheme
//   VITE_APP_NAME=OpenPheme

const env = import.meta.env

export const REPO_URL = env.VITE_REPO_URL || 'https://github.com/openpheme/openpheme'
export const REPO_LABEL = env.VITE_REPO_LABEL || '/openpheme'
export const APP_NAME = env.VITE_APP_NAME || 'OpenPheme'
