import React, { useEffect, useState } from "react";

const API_KEY = "2cfd4640eb4a410e8f7a4847d4399e2b";
const API_URL = `https://newsapi.org/v2/top-headlines?country=us&apiKey=${API_KEY}`;

// Initial mock state for CRUD
const mockNews = [
  {
    id: 1,
    title: "Mock News 1",
    description: "Description for mock news 1",
    url: "#",
  },
  {
    id: 2,
    title: "Mock News 2",
    description: "Description for mock news 2",
    url: "#",
  },
];

export default function NewsList() {
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [newTitle, setNewTitle] = useState("");
  const [newDesc, setNewDesc] = useState("");

  // Fetch real news (GET)
  useEffect(() => {
    const fetchNews = async () => {
      try {
        const response = await fetch(API_URL);
        if (!response.ok) throw new Error("Failed to fetch news");
        const data = await response.json();
        setNews(data.articles.map((item, index) => ({ id: index + 1, ...item })));
      } catch (err) {
        console.log("Using mock data due to API error");
        setNews(mockNews);
      } finally {
        setLoading(false);
      }
    };

    fetchNews();
  }, []);

  // CREATE a new article
  const handleAdd = () => {
    const newArticle = {
      id: news.length ? news[news.length - 1].id + 1 : 1,
      title: newTitle,
      description: newDesc,
      url: "#",
    };
    setNews([...news, newArticle]);
    setNewTitle("");
    setNewDesc("");
  };

  // UPDATE an article
  const handleUpdate = (id) => {
    const updatedTitle = prompt("Enter new title:");
    const updatedDesc = prompt("Enter new description:");
    setNews(news.map(item => item.id === id ? { ...item, title: updatedTitle, description: updatedDesc } : item));
  };

  // DELETE an article
  const handleDelete = (id) => {
    setNews(news.filter(item => item.id !== id));
  };

  if (loading) return <p>Loading news...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <div>
      <h2>Add News</h2>
      <input
        type="text"
        placeholder="Title"
        value={newTitle}
        onChange={(e) => setNewTitle(e.target.value)}
      />
      <input
        type="text"
        placeholder="Description"
        value={newDesc}
        onChange={(e) => setNewDesc(e.target.value)}
      />
      <button onClick={handleAdd}>Add</button>

      <h2>News List</h2>
      {news.map((article) => (
        <div key={article.id} style={{ border: "1px solid #ccc", margin: 10, padding: 10 }}>
          <h3>{article.title}</h3>
          <p>{article.description}</p>
          <small>Source: {article.source?.name || "User Added"}</small><br />
          <a href={article.url} target="_blank" rel="noopener noreferrer">Read more</a><br />
          <button onClick={() => handleUpdate(article.id)}>Edit</button>
          <button onClick={() => handleDelete(article.id)}>Delete</button>
        </div>
      ))}
    </div>
  );
}
