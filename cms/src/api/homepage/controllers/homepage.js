const { createCoreController } = require('@strapi/strapi').factories;

module.exports = createCoreController('api::homepage.homepage', ({ strapi }) => ({
  async find(ctx) {
    // Get homepage data
    const result = await super.find(ctx);

    // If no homepage data exists yet, return empty result
    if (!result || !result.data) {
      return { data: null, meta: {} };
    }

    const { data, meta } = result;

    // Fetch all about-cards
    const aboutCards = await strapi.entityService.findMany('api::about-card.about-card', {
      fields: ['title', 'text'],
      sort: { id: 'asc' },
    });

    // Add aboutCards to the homepage data
    if (data) {
      data.aboutCards = aboutCards || [];
    }

    return { data, meta };
  }
}));
