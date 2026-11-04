/* GET news view */
const news = (req, res) => {
  res.render('news', { title: 'Travlr Getaways - News', page: 'news' });
};

module.exports = {
  news
};
