import './Feed.css'
import PostCard from '../components/PostCard'

const mockPosts = [
  {
    id: 1,
    image: 'https://picsum.photos/400/300?1',
    context: 'Mar del Plata · January',
    description: 'I spent my vacation near the sea.',
    reflection: 'It was relaxing and inspiring.'
  },
  {
    id: 2,
    image: 'https://picsum.photos/400/300?2',
    context: 'Buenos Aires · February',
    description: 'I stayed in the city and studied English.',
    reflection: 'I felt proud of being consistent.'
  }
]

function Feed() {
  return (
    <main className="feed">
      {mockPosts.map(post => (
        <PostCard key={post.id} post={post} />
      ))}
    </main>
  )
}

export default Feed
