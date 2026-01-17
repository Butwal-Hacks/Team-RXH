import React, { useState } from 'react';
import './sentiment.css';

function Sentiment() {
  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState('');
  const [filteredComments, setFilteredComments] = useState([]);

  // Negative words list for sentiment analysis
  const negativeWords = [
    'bad', 'sad', 'angry', 'upset', 'hate', 'die', 'fool', 'ugly', 'nasty', 'stupid',
    'annoying', 'awful', 'terrible', 'horrible', 'dreadful', 'depressing', 'miserable',
    'unhappy', 'disgusting', 'frustrating', 'hopeless', 'worthless', 'pathetic', 'lame',
    'sucks', 'suck', 'kill', 'death', 'suicide', 'harm', 'violence', 'abuse', 'rape',
    'murder', 'assault', 'threat', 'bully', 'harass', 'torture', 'destroy'
  ];

 
  const analyzeSentiment = (comment) => {
    const lowerComment = comment.toLowerCase();
    return negativeWords.some(word => lowerComment.includes(word));
  };


  const handleSubmitComment = (e) => {
    e.preventDefault();

    if (newComment.trim() === '') return;

   
    if (analyzeSentiment(newComment)) {
      alert('Your comment contains negative content and cannot be posted. Please keep comments positive and supportive.');
      setNewComment('');
      return;
    }

    
    const commentObj = {
      id: Date.now(),
      text: newComment,
      timestamp: new Date().toLocaleString(),
      sentiment: 'positive'
    };

    setComments([...comments, commentObj]);
    setFilteredComments([...filteredComments, commentObj]);
    setNewComment('');
  };

 
  const deleteComment = (commentId) => {
    const updatedComments = comments.filter(comment => comment.id !== commentId);
    const updatedFiltered = filteredComments.filter(comment => comment.id !== commentId);
    setComments(updatedComments);
    setFilteredComments(updatedFiltered);
  };

  return (
    <div className="sentiment-container">
      <h2>Community Support Comments</h2>
      <p>Share positive thoughts and support. Negative comments will be automatically filtered out.</p>

      <form onSubmit={handleSubmitComment} className="comment-form">
        <textarea
          value={newComment}
          onChange={(e) => setNewComment(e.target.value)}
          placeholder="Share your positive thoughts and support..."
          rows="4"
          maxLength="500"
        />
        <button type="submit" className="submit-btn">Post Comment</button>
      </form>

      <div className="comments-section">
        <h3>Comments ({filteredComments.length})</h3>
        {filteredComments.length === 0 ? (
          <p className="no-comments">No comments yet. Be the first to share positive support!</p>
        ) : (
          filteredComments.map(comment => (
            <div key={comment.id} className="comment-card">
              <div className="comment-content">
                <p>{comment.text}</p>
                <span className="comment-timestamp">{comment.timestamp}</span>
              </div>
              <button
                onClick={() => deleteComment(comment.id)}
                className="delete-btn"
                title="Delete comment"
              >
                ×
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default Sentiment;