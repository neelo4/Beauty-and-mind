import { Link, useParams } from 'react-router-dom'
import ArticleBody from '../components/ArticleBody'
import CategoryLabel from '../components/CategoryLabel'
import PostCard from '../components/PostCard'
import SiteFooter from '../components/SiteFooter'
import SiteHeader from '../components/SiteHeader'
import { usePosts } from '../hooks/usePosts'

const PostPage = () => {
  const { slug } = useParams<{ slug: string }>()
  const { posts, isLoadingPosts } = usePosts()

  const post = posts.find((story) => story.slug === slug) ?? posts[0]
  const related = posts.filter((story) => story.slug !== post?.slug).slice(0, 3)

  if (!post) {
    return (
      <div className="min-h-screen bg-paper text-ink">
        <SiteHeader />
        <main className="mx-auto flex max-w-2xl flex-col items-center gap-6 px-4 py-24 text-center sm:px-6">
          <h1 className="font-display text-4xl font-normal text-ink">
            {isLoadingPosts ? 'Opening the story…' : 'This story has wandered off'}
          </h1>
          {!isLoadingPosts ? (
            <Link to="/" className="text-lg text-plum underline underline-offset-4 hover:text-accent">
              Return to the journal
            </Link>
          ) : null}
        </main>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-paper text-ink">
      <SiteHeader />

      <main className="pb-24">
        <article>
          <header className="mx-auto flex max-w-4xl flex-col items-center gap-6 px-4 pt-4 text-center sm:px-6 md:pt-8">
            <div className="flex flex-col items-center gap-3 md:gap-4">
              <CategoryLabel size="large">{post.category}</CategoryLabel>
              <h1 className="font-display text-[2.6rem] font-normal leading-[1.05] tracking-[-0.025em] text-ink sm:text-6xl md:text-[4.25rem]">
                {post.title}
              </h1>
            </div>
            <p className="max-w-2xl text-lg leading-relaxed text-ink/75 md:text-xl">{post.highlight}</p>
            <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-2 text-[0.95rem] text-ink/70">
              <img
                src={post.author.avatar}
                alt=""
                className="h-9 w-9 rounded-full object-cover"
              />
              <span className="font-medium text-ink">by {post.author.name}</span>
              <span aria-hidden="true">·</span>
              <span>{post.publishedAt}</span>
              <span aria-hidden="true">·</span>
              <span>{post.readingTime}</span>
            </div>
          </header>

          <figure className="mx-auto mt-12 max-w-6xl px-4 sm:px-6 md:mt-16 lg:px-10">
            <div className="aspect-[16/9] overflow-hidden bg-line">
              <img src={post.coverImage} alt="" className="h-full w-full object-cover" />
            </div>
          </figure>

          <div className="mx-auto mt-12 max-w-[42rem] px-4 sm:px-6 md:mt-16">
            {post.summary ? (
              <p className="mb-10 border-b border-line pb-10 font-serif text-[1.35rem] italic leading-[1.6] text-ink/80">
                {post.summary}
              </p>
            ) : null}
            <ArticleBody content={post.content} />
          </div>
        </article>

        {related.length > 0 ? (
          <section className="mx-auto mt-24 max-w-7xl px-4 sm:px-6 lg:px-10">
            <div className="mb-10 border-t border-ink/80 pt-4">
              <h2 className="font-display text-3xl font-normal tracking-[-0.015em] text-ink md:text-4xl">
                Keep reading
              </h2>
            </div>
            <div className="grid gap-x-10 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((story) => (
                <PostCard key={story.slug} post={story} />
              ))}
            </div>
          </section>
        ) : null}
      </main>

      <SiteFooter />
    </div>
  )
}

export default PostPage
