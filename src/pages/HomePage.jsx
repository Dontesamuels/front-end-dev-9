import { useEffect, useState } from "react";
import { useArticles } from "../context/ArticlesContext";

const HomePage = () => {
  const { saveArticle, getUserSavedArticles } = useArticles();
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);

  const savedArticles = getUserSavedArticles();

  useEffect(() => {
    const fetchArticles = async () => {
      setLoading(true);
      const apiKey = import.meta.env.VITE_NY_TIMES_API_KEY;
      const res = await fetch(`https://api.nytimes.com/svc/topstories/v2/home.json?api-key=${apiKey}`);
      const data = await res.json();
      setArticles(data.results || []);
      setLoading(false);
    };
    fetchArticles();
  }, []);

  if (loading) return <h2>Loading articles...</h2>;

  return (
    <div style={{ padding: "20px" }}>
      <h2>Top Stories</h2>
      <ul>
        {articles.map((a) => (
          <li key={a.url} style={{ marginBottom: "10px" }}>
            <a href={a.url} target="_blank">{a.title}</a>
            <button 
              onClick={() => saveArticle({ id: a.url, title: a.title })}
              disabled={savedArticles.find(sa => sa.id === a.url)}
              style={{ marginLeft: "10px" }}
            >
              {savedArticles.find(sa => sa.id === a.url) ? "Saved" : "Save"}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default HomePage;