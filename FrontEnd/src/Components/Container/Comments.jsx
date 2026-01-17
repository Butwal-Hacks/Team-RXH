import React, { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { posts, getTimeAgo } from '../../assets/Data/Data'
import '../../assets/Style/Comments.css'

// Negative words list for sentiment analysis
const negativeWords = [
    'bad', 'sad', 'angry', 'upset', 'hate', 'die', 'fool', 'ugly', 'nasty', 'stupid',
    'annoying', 'awful', 'terrible', 'horrible', 'dreadful', 'depressing', 'miserable',
    'unhappy', 'disgusting', 'frustrating', 'hopeless', 'worthless', 'pathetic', 'lame',
    'sucks', 'suck', 'kill', 'death', 'suicide', 'harm', 'violence', 'abuse', 'rape',
    'murder', 'assault', 'threat', 'bully', 'harass', 'torture', 'destroy', 'idiot',
    'dumb', 'loser', 'trash', 'garbage', 'useless', 'freak', 'weirdo', 'creep', 'psycho'
];

const analyzeSentiment = (comment) => {
    const lowerComment = comment.toLowerCase();
    return negativeWords.some(word => lowerComment.includes(word));
};

function PostComments() {
    const { postId } = useParams()
    const post = posts.find(p => p.postId === parseInt(postId))

    const [comments, setComments] = useState(post?.comments || [])
    const [newComment, setNewComment] = useState('')
    const [showWarning, setShowWarning] = useState(false)

    if (!post) {
        return (
            <div className="comment-section">
                <h2>Post not found</h2>
                <Link to="/stories">← Back to Stories</Link>
            </div>
        )
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        if (!newComment.trim()) return

        // Check for negative sentiment
        if (analyzeSentiment(newComment)) {
            setShowWarning(true)
            // Auto-hide warning after 4 seconds
            setTimeout(() => setShowWarning(false), 4000)
            setNewComment('') // Clear the negative comment
            return
        }

        const newCommentObj = {
            id: Date.now(),
            username: `Anonymous_${Math.random().toString(36).substring(2, 7)}`,
            text: newComment,
            timestamp: Date.now()
        }

        setComments([...comments, newCommentObj])
        setNewComment('')
        setShowWarning(false)
    }

    // Function to delete a comment
    const handleDeleteComment = (commentId) => {
        setComments(comments.filter(comment => comment.id !== commentId))
    }

    return (
        <div className="comment-section">
            <Link to="/stories" className="back-link">← Back</Link>

            <div className="post-preview">
                <p><strong>{post.username}</strong> • {getTimeAgo(post.timestamp)}</p>
                <p>{post.description}</p>
            </div>

            <h3>Comments ({comments.length})</h3>

            {/* Warning message for negative comments */}
            {showWarning && (
                <div className="sentiment-warning">
                    <span className="warning-icon">⚠️</span>
                    <p>Your comment contains negative or harmful content and cannot be posted. Please keep comments positive and supportive.</p>
                </div>
            )}

            <form onSubmit={handleSubmit} className="comment-form">
                <textarea
                    placeholder="Write a supportive comment..."
                    value={newComment}
                    onChange={(e) => setNewComment(e.target.value)}
                    className="comment-textarea"
                />
                <button type="submit" className="comment-submit">
                    Post
                </button>
            </form>

            <div className="comments-list">
                {comments.length === 0 ? (
                    <p className="no-comments">No comments yet. Be the first to share support!</p>
                ) : (
                    comments.map((comment) => (
                        <div key={comment.id} className="comment-card">
                            <div className="comment-content">
                                <p><strong>{comment.username}</strong> • {getTimeAgo(comment.timestamp)}</p>
                                <p>{comment.text}</p>
                            </div>
                            <button 
                                className="delete-comment-btn"
                                onClick={() => handleDeleteComment(comment.id)}
                                title="Delete comment"
                            >
                                ×
                            </button>
                        </div>
                    ))
                )}
            </div>
        </div>
    )
}

export default PostComments
