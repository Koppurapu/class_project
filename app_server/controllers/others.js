module.exports.about = function(req, res){
  res.render('generic-text', { title: 'about' });
};

module.exports.contact = function(req, res){
  res.render('contact', { title: 'contact' });
};