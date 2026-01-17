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