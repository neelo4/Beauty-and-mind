import { Link } from 'react-router-dom'
import type { BlogPost } from '../data/posts'
import CategoryLabel from './CategoryLabel'

type PostCardProps = {
  post: BlogPost
}

const PostCard = ({ post }: PostCardProps) => {
  return (
    <Link to={`/post/${post.slug}`} className="group flex flex-col gap-4">
      <div className="aspect-[4/3] overflow-hidden bg-line">
        <img
          src={post.coverImage}
          alt=""
          loading="lazy"
          className="h-full w-full object-cover transition duration-700 ease-out group-hover:scale-[1.03]"
        />
      </div>
      <div className="flex flex-col gap-3">
        <CategoryLabel>{post.category}</CategoryLabel>
        <h3 className="font-display text-[1.65rem] font-normal leading-[1.15] tracking-[-0.015em] text-ink transition group-hover:text-accent">
          {post.title}
        </h3>
        <p className="text-[1.02rem] leading-relaxed text-ink/75">{post.highlight}</p>
        <p className="text-sm font-medium text-ink">by {post.author.name}</p>
      </div>
    </Link>
  )
}

export default PostCard
