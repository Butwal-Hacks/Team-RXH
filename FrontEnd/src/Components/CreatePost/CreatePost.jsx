import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../../assets/Style/CreatePost.css';

function CreatePost() {
    const [description, setDescription] = useState('');
    const [category, setCategory] = useState('');
    const navigate = useNavigate();

    const categories = ['Anxiety', 'Depression', 'Self-Care', 'Stress', 'Loneliness', 'Recovery', 'Grief'];

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!description.trim() || !category.trim()) return;

        const newPost = {
            postId: Date.now(), // Use timestamp as ID
            username: `Anonymous_${Math.random().toString(36).substring(2, 7)}`,
            timestamp: Date.now(),
            category: category,
            description: description,
            initialHeart: 0,
            initialCare: 0,
            initialSad: 0,
            comments: []
        };

        // Get existing posts from localStorage
        const storedPosts = JSON.parse(localStorage.getItem('posts') || '[]');
        storedPosts.push(newPost);
        localStorage.setItem('posts', JSON.stringify(storedPosts));

        // Reset form
        setDescription('');
        setCategory('');

        // Reload to update posts
        window.location.reload();
    };

    return (
        <div className="create-post-container">
            <h2>Create New Post</h2>
            <form onSubmit={handleSubmit}>
                <div className="category-section">
                    <label>Category:</label>
                    <div className="category-buttons">
                        {categories.map(cat => (
                            <button
                                key={cat}
                                type="button"
                                onClick={() => setCategory(cat)}
                                className={`category-button ${category === cat ? 'selected' : ''}`}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>
                </div>
                <div className="description-section">
                    <label>Description:</label>
                    <textarea
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        placeholder="Share your thoughts..."
                        rows="5"
                        className="description-textarea"
                    />
                </div>
                <button type="submit" className="submit-button">
                    Post
                </button>
            </form>
        </div>
    );
}

export default CreatePost;