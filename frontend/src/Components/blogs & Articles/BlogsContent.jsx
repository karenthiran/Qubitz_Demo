import { useEffect, useState } from "react";

const BlogsContent = () => {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/articles")
      .then((res) => res.json())
      .then((data) => {
        setArticles(data);
        setLoading(false);
      });
  }, []);

  if (loading) return <p>Loading posts...</p>;

  return (
    <div className='grid'>
      {articles.map((post, i) => (
        <a
          key={i}
          href={post.url}
          target='_blank'
          rel='noopener noreferrer'
          className='card'
        >
          <img src={post.image} alt={post.title} />
          <h3>{post.title}</h3>
          <p>{post.description}</p>
        </a>
      ))}
    </div>
  );
};

export default BlogsContent;
