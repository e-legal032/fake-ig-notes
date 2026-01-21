import './PostCard.css'

function PostCard({ post }) {
  return (
    <article className="post-card">
      <img src={post.image} alt="" className="post-image" />

      <div className="post-content">
        <span className="post-context">{post.context}</span>
        <p>{post.description}</p>
        <p className="post-reflection">{post.reflection}</p>
      </div>

      <div className="post-actions">
        <button>Edit</button>
        <button>Delete</button>
      </div>
    </article>
  )
}

export default PostCard
