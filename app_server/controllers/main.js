/* GET Homepage */
const index = (req, res) => {
  res.render('index', { title: 'Travlr Getaways', page: 'index' });
};

module.exports = {
  index
};
