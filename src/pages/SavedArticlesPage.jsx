import { useArticles } from "../context/ArticlesContext";

const SavedArticlesPage = () => {
  const { getUserSavedArticles, removeArticle } = useArticles();
  const articles = getUserSavedArticles();

  if (articles.length === 0) return <h2>No saved articles yet.</h2>;

  return (
    <div style={{ padding: "20px" }}>
      <h2>Saved Articles</h2>
      <ul>
        {articles.map(a => (
          <li key={a.id}>
            {a.title} 
            <button onClick={() => removeArticle(a.id)} style={{ marginLeft: "10px" }}>Remove</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default SavedArticlesPage;