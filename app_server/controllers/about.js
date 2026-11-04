/* GET about view */
const about = (req, res) => {
  res.render('about', { title: 'Travlr Getaways - About', page: 'about' });
};

module.exports = {
  about
};
