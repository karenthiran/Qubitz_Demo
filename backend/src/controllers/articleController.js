const Article = require('../models/Article');
const ogs = require('open-graph-scraper');

// Scrape LinkedIn Metadata
exports.scrapeMetadata = async (req, res) => {
  const { url } = req.body;
  if (!url) return res.status(400).json({ message: "URL is required" });

  try {
    const options = { 
      url,
      timeout: 10000,
      fetchOptions: { 'user-agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/115.0.0.0 Safari/537.36' }
    };
    const { result } = await ogs(options);
    res.status(200).json({
      title: result.ogTitle || "",
      description: result.ogDescription || "",
      image: result.ogImage?.[0]?.url || result.ogImage?.url || ""
    });
  } catch (error) {
    res.status(500).json({ message: "Scrape failed" });
  }
};

// Create Article
exports.createArticle = async (req, res) => {
  try {
    const newArticle = new Article(req.body);
    const savedArticle = await newArticle.save();
    res.status(201).json(savedArticle);
  } catch (err) {
    res.status(500).json({ message: "Save Error" });
  }
};

// Get Articles
exports.getArticles = async (req, res) => {
  try {
    const articles = await Article.find({ published: true }).sort({ createdAt: -1 });
    res.status(200).json(articles);
  } catch (error) {
    res.status(500).json({ message: "Fetch Error" });
  }
};

// @desc    Delete an article
// @route   DELETE /api/articles/:id
exports.deleteArticle = async (req, res) => {
  try {
    const article = await Article.findById(req.params.id);
    if (!article) {
      return res.status(404).json({ message: "Article not found" });
    }

    await article.deleteOne();
    res.status(200).json({ message: "Article removed successfully" });
  } catch (error) {
    console.error("Delete Error:", error);
    res.status(500).json({ message: "Server error while deleting" });
  }
};