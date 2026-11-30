// Mini routeur partagé : chaque module déclare ses routes, main.js les branche.
const json = (res, data, code = 200) => {
  res.writeHead(code, { 'Content-Type': 'application/json; charset=utf-8' });
  res.end(JSON.stringify(data));
};
const buildRouter = modules => {
  const table = new Map();
  for (const m of modules) for (const r of m.routes) table.set(`${r.method} ${r.path}`, r.handler);
  return (method, path) => table.get(`${method} ${path}`);
};
module.exports = { json, buildRouter };
