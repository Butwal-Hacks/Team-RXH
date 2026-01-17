import React from 'react'
import Container from '../Container/Container'
import { posts } from '../assets/Data/Data'

function Stories() {
  return (
    <div>
      {posts.map(post => (
        <Container key={post.postId} {...post} />
      ))}
    </div>
  )
}

export default Stories