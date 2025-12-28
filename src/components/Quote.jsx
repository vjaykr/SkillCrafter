import { useState, useEffect } from 'react';

const Quote = () => {
  const [quote, setQuote] = useState({ text: '', author: '' });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('https://api.quotable.io/random?tags=education,wisdom,success')
      .then(response => response.json())
      .then(data => {
        setQuote({ text: data.content, author: data.author });
        setLoading(false);
      })
      .catch(() => {
        setQuote({ 
          text: 'The beautiful thing about learning is that no one can take it away from you.', 
          author: 'B.B. King' 
        });
        setLoading(false);
      });
  }, []);

  if (loading) return <div className="quote loading">✨ Loading inspiration...</div>;

  return (
    <div className="quote">
      <p>"{quote.text}"</p>
      <span>— {quote.author}</span>
    </div>
  );
};

export default Quote;