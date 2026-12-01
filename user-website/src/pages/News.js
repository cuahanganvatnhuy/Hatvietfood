import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getPublishedNews } from '../services/dataService';
import { getNewsContentText } from '../utils/newsContent';
import { getNewsPathSegment } from '../utils/newsSeo';
import '../css/News.css';

const News = () => {
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchNews();
  }, []);

  const fetchNews = async () => {
    try {
      const newsData = await getPublishedNews();
      setNews(newsData);
    } catch (error) {
      console.error('Error fetching news:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="loading">Đang tải...</div>;
  }

  return (
    <div className="news-page">
      <div className="container">
        <h1 className="page-title">Tin Tức</h1>
        
        {news.length === 0 ? (
          <div className="empty-state">
            Chưa có tin tức nào.
          </div>
        ) : (
          <div className="news-grid">
            {news.map((item) => (
              <Link
                to={`/news/${getNewsPathSegment(item)}`}
                key={item.id}
                className="news-card"
              >
                {item.imageUrl && (
                  <img src={item.imageUrl} alt={item.imageAlt || item.title} className="news-image" />
                )}
                <div className="news-info">
                  <h3 className="news-title">{item.title}</h3>
                  {item.summary && (
                    <p className="news-summary">{item.summary}</p>
                  )}
                  {!item.summary && (
                    <p className="news-summary">{getNewsContentText(item.content).slice(0, 180)}</p>
                  )}
                  <div className="news-meta">
                    <span className="news-author">✍️ {item.author}</span>
                    <span className="news-date">
                      📅 {new Date(item.createdAt).toLocaleDateString('vi-VN')}
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default News;