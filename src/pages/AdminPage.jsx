import { useArticles } from "../context/ArticlesContext";

const AdminPage = () => {
  const { getAllUserArticles } = useArticles();
  const allArticles = getAllUserArticles();

  if (Object.keys(allArticles).length === 0) return <h2>No saved articles yet.</h2>;

  return (
    <div style={{ padding: "20px" }}>
      <h2>All Users’ Saved Articles (Admin)</h2>
      {Object.entries(allArticles).map(([username, articles]) => (
        <div key={username} style={{ marginBottom: "20px" }}>
          <h3>{username}</h3>
          <ul>
            {articles.map(a => <li key={a.id}>{a.title}</li>)}
          </ul>
        </div>
      ))}
    </div>
  );
};

export default AdminPage;