/* GET contact view */
const contact = (req, res) => {
  res.render('contact', { title: 'Travlr Getaways - Contact', page: 'contact' });
};

module.exports = {
  contact
};
