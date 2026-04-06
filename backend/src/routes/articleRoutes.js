const express = require('express');
const router = express.Router();
// ADD 'deleteArticle' TO THE IMPORT LIST BELOW
const { 
  createArticle, 
  getArticles, 
  scrapeMetadata, 
  deleteArticle 
} = require('../controllers/articleController');

router.get('/', getArticles);
router.post('/', createArticle);
router.post('/scrape', scrapeMetadata); 
router.delete('/:id', deleteArticle); // This will now work correctly

module.exports = router;