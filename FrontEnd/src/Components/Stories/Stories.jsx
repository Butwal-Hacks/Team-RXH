import React, { useState } from 'react'
import { posts } from '../../assets/Data/Data'
import Container from '../Container/Container'
import '../../assets/Style/Stories.css'

function Stories() {
  const [activeFilter, setActiveFilter] = useState('All')

  const categories = ['All', 'Anxiety', 'Depression', 'Self-Care', 'Stress', 'Loneliness', 'Recovery', 'Grief']

  let filteredPosts = []
  if (activeFilter === 'All') {
    filteredPosts = posts
  } else {
    filteredPosts = posts.filter(post => post.category === activeFilter)
  }

  filteredPosts = [...filteredPosts].reverse()

  return (
    <div className="stories-container">
      <div className="filter">
        {categories.map(category => (
          <button
            key={category}
            className={activeFilter === category ? 'filter-btn active' : 'filter-btn'}
            onClick={() => setActiveFilter(category)}
          >
            {category}
          </button>
        ))}
      </div>
      
      <div className="posts-list">
        {filteredPosts.map(post => (
          <Container key={post.postId} {...post} />
        ))}
      </div>
    </div>
  )
}

export default Stories