var express = require('express');
var router = express.Router();
var StudentModel = require('../models/Student')
var ProductModel = require('../models/Product')

/* GET home page. */
router.get('/', function(req, res, next) {
  res.render('index', { title: 'Express' });
});

router.get('/add-student', function(req, res, next) {
  res.render('add-student');
});

router.post('/add-student-process', function(req, res, next) {
    data = {
      sname : req.body.sname,
      sage : req.body.sage,
      semail: req.body.semail
    }

    var newStudent = new StudentModel(data)
    newStudent.save()
    .then(() => res.send(`Data Added`))
    .catch((err) => res.send(`Error: ${err}`))
});

router.get('/display-student', function(req, res, next) {
  StudentModel.find()
  .then((data) =>{
    console.log(data)
    res.render('display-student', { students: data });
  }    
  )
  .catch(
    err => {
      res.send('Error:', err);
    }
  )
  
});

router.get('/add-product', function(req, res, next) {
  res.render('add-product');
});

router.post('/add-product-process', function(req, res, next) {
  var data = {
    pname : req.body.pname,
    pdetails : req.body.pdetails,
    pprice : req.body.pprice
  };

  var newProduct = ProductModel(data)
  newProduct.save()
  .then(()=>{res.send("Product Added")})
  .catch((err)=>{console.log("Error "+err)})
});

router.get('/display-product', function(req, res, next) {
  ProductModel.find()
  .then((data) => {
    console.log(data);
    res.render('display-product', {mydata:data})
  })
  .catch((err) => {console.log("Error : " + err)})
});

router.get('/delete-product/:id', function(req, res, next) {
  var myid = req.params.id;
  ProductModel.findByIdAndDelete(myid)
  .then(() =>{
    res.redirect('/display-product')
  })
  .catch((err)=>{
    console.log('Error : ' +err)
  })
});

router.get('/update-product/:id', function(req, res, next) {
  var myid = req.params.id;
  ProductModel.findById(myid)
  .then((data) => {
    res.render('update-product',{mydata : data})
  })
  .catch((err)=>{console.log("Error : "+err)})
});

router.post('/update-product-process/:id', function(req, res, next) {
  var data = {
    pname : req.body.pname,
    pdetails : req.body.pdetails,
    pprice : req.body.pprice
  };
  var myid = req.params.id;
  ProductModel.findByIdAndUpdate(myid,data)
  .then(()=>{
    res.redirect('/display-product')
  })
  .catch((err)=>{console.log("Error "+err)})
});

module.exports = router;
