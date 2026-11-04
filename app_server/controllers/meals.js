/* GET meals view */
const meals = (req, res) => {
  res.render('meals', { title: 'Travlr Getaways - Meals', page: 'meals' });
};

module.exports = {
  meals
};
