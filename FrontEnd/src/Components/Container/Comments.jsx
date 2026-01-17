import React, { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { posts, getTimeAgo } from '../../assets/Data/Data'
import './Comment.css'

function PostComments() {
    const { postId } = useParams()
    const post = posts.find(p => p.postId === parseInt(postId))

    const [comments, setComments] = useState(post?.comments || [])
    const [newComment, setNewComment] = useState('')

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

        const newCommentObj = {
            id: Date.now(),
            username: `Anonymous_${Math.random().toString(36).substring(2, 7)}`,
            text: newComment,
            timestamp: Date.now()
        }

        setComments([...comments, newCommentObj])
        setNewComment('')
    }

    return (
        <div className="comment-section">
            <Link to="/stories" className="back-link">← Back</Link>

            <div className="post-preview">
                <p><strong>{post.username}</strong> • {getTimeAgo(post.timestamp)}</p>
                <p>{post.description}</p>
            </div>

            <h3>Comments ({comments.length})</h3>

            <form onSubmit={handleSubmit} className="comment-form">
                <textarea
                    placeholder="Write a comment..."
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
                    <p className="no-comments">No comments yet.</p>
                ) : (
                    comments.map((comment) => (
                        <div key={comment.id} className="comment-card">
                            <p><strong>{comment.username}</strong> • {getTimeAgo(comment.timestamp)}</p>
                            <p>{comment.text}</p>
                        </div>
                    ))
                )}
            </div>
        </div>
    )
}

export default PostComments

// export default PostComments
