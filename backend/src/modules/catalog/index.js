// Module CATALOG : seul propriétaire des catégories et des services.
// Interface publique : listCategories, listServices, getServicesByIds, routes.
const { CATEGORIES, SERVICES } = require('./data');
const { json } = require('../../shared/http');

const listCategories = () => CATEGORIES;
const listServices = () => SERVICES;
const getServicesByIds = ids => ids.map(id => SERVICES.find(s => s.id === id)).filter(Boolean);

const routes = [
  { method: 'GET', path: '/api/categories', handler: (req, res) => json(res, CATEGORIES) },
];
module.exports = { name: 'catalog', listCategories, listServices, getServicesByIds, routes };
