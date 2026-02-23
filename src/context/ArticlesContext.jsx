import { createContext, useContext, useState } from "react";
import { useAuth } from "./AuthContext";

const ArticlesContext = createContext();

export const ArticlesProvider = ({ children }) => {
  const { user } = useAuth();
  const [savedArticlesByUser, setSavedArticlesByUser] = useState({});

  const saveArticle = (article) => {
    if (!user) return;
    setSavedArticlesByUser(prev => {
      const userArticles = prev[user.username] || [];
      if (!userArticles.find(a => a.id === article.id)) {
        return { ...prev, [user.username]: [...userArticles, article] };
      }
      return prev;
    });
  };

  const removeArticle = (articleId) => {
    if (!user) return;
    setSavedArticlesByUser(prev => {
      const userArticles = prev[user.username] || [];
      return { ...prev, [user.username]: userArticles.filter(a => a.id !== articleId) };
    });
  };

  const getUserSavedArticles = () => user ? savedArticlesByUser[user.username] || [] : [];
  const getAllUserArticles = () => savedArticlesByUser;

  return (
    <ArticlesContext.Provider value={{ saveArticle, removeArticle, getUserSavedArticles, getAllUserArticles }}>
      {children}
    </ArticlesContext.Provider>
  );
};

export const useArticles = () => useContext(ArticlesContext);