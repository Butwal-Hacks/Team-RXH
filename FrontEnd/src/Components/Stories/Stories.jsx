import React, { useState, useEffect } from 'react'
import { posts as initialPosts } from '../../assets/Data/Data'
import Container from '../Container/Container'
import '../../assets/Style/Stories.css'

function Stories() {
  const [activeFilter, setActiveFilter] = useState('All')
  const [posts, setPosts] = useState(initialPosts)

  const categories = ['All', 'Anxiety', 'Depression', 'Self-Care', 'Stress', 'Loneliness', 'Recovery', 'Grief']

  useEffect(() => {
    const loadPosts = () => {
      const stored = localStorage.getItem('posts')
      if (stored) {
        try {
          const parsed = JSON.parse(stored)
          setPosts([...initialPosts, ...parsed])
        } catch (e) {
          setPosts(initialPosts)
        }
      } else {
        setPosts(initialPosts)
      }
    }

    loadPosts()

    const handleStorageChange = (e) => {
      if (e.key === 'posts') {
        loadPosts()
      }
    }

    window.addEventListener('storage', handleStorageChange)

    return () => window.removeEventListener('storage', handleStorageChange)
  }, [])

  let filteredPosts = []
  if (activeFilter === 'All') {
    filteredPosts = posts
  } else {
    filteredPosts = posts.filter(post => post.category === activeFilter)
  }

  filteredPosts = [...filteredPosts].reverse()

  return (
    <div className="StoriesContainer">
      <div className="filter">
        {categories.map(category => (
          <button
            key={category}
            className={`filter-btn${activeFilter === category ? ' active' : ''}`}
            onClick={() => setActiveFilter(category)}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="PostList">
        {filteredPosts.map(post => (
          <Container key={post.postId} {...post} />
        ))}
      </div>
    </div>
  )
}

export default Stories