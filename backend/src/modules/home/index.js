// Module HOME : compose l'accueil. Dépend uniquement de l'interface publique de CATALOG.
const catalog = require('../catalog');
const { HOME } = require('./content');
const { json } = require('../../shared/http');

const getHome = () => ({ ...HOME, categories: catalog.listCategories(), top: catalog.getServicesByIds(HOME.topIds) });

const routes = [
  { method: 'GET', path: '/api/home', handler: (req, res) => json(res, getHome()) },
];
module.exports = { name: 'home', getHome, routes };
