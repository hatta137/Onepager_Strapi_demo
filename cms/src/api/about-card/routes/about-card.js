const { createCoreRouter } = require('@strapi/strapi').factories;

module.exports = createCoreRouter('api::about-card.about-card', {
  config: {
    find: {
      auth: false,
    },
    findOne: {
      auth: false,
    },
  },
});
