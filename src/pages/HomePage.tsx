import { useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import AboutMe from '../components/AboutMe'
import CategoryLabel from '../components/CategoryLabel'
import PostCard from '../components/PostCard'
import SiteFooter from '../components/SiteFooter'
import SiteHeader from '../components/SiteHeader'
import { usePosts } from '../hooks/usePosts'

const HomePage = () => {
  const { posts, isLoadingPosts } = usePosts()
  const location = useLocation()

  // Posts arrive sorted with pinned stories first, so the first one is the feature.
  const featured = posts[0]
  const morePosts = posts.slice(1)

  useEffect(() => {
    if (!location.hash) return
    document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: 'smooth' })
  }, [location.hash])

  return (
    <div className="min-h-screen bg-paper text-ink">
      <SiteHeader />

      <main className="mx-auto flex max-w-7xl flex-col gap-20 px-4 pb-24 sm:px-6 md:gap-28 lg:px-10">
        {featured ? (
          <Link
            to={`/post/${featured.slug}`}
            className="group grid gap-6 bg-card p-4 sm:p-6 md:gap-10 lg:grid-cols-[minmax(0,1.75fr)_minmax(0,1fr)] lg:items-center lg:p-8"
          >
            <div className="aspect-[16/10] overflow-hidden bg-line">
              <img
                src={featured.coverImage}
                alt=""
                className="h-full w-full object-cover transition duration-700 ease-out group-hover:scale-[1.02]"
              />
            </div>
            <div className="flex flex-col gap-5 pb-2 lg:pb-0 lg:pr-4">
              <CategoryLabel size="medium">{featured.category}</CategoryLabel>
              <h1 className="font-display text-4xl font-normal leading-[1.05] tracking-[-0.02em] text-plum sm:text-5xl lg:text-[3.4rem]">
                {featured.title}
              </h1>
              <p className="text-lg leading-relaxed text-ink/80">{featured.highlight}</p>
              <p className="text-base font-medium text-ink">by {featured.author.name}</p>
            </div>
          </Link>
        ) : (
          <div className="bg-card px-6 py-20 text-center">
            <h1 className="font-display text-4xl text-ink">
              {isLoadingPosts ? 'Gathering stories…' : 'New stories are on their way'}
            </h1>
          </div>
        )}

        {morePosts.length > 0 ? (
          <section id="stories" className="scroll-mt-8">
            <div className="mb-10 flex items-baseline gap-6 border-t border-ink/80 pt-4">
              <h2 className="font-display text-3xl font-normal tracking-[-0.015em] text-ink md:text-4xl">
                Latest stories
              </h2>
            </div>
            <div className="grid gap-x-10 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
              {morePosts.map((post) => (
                <PostCard key={post.slug} post={post} />
              ))}
            </div>
          </section>
        ) : null}

        <AboutMe latestPost={featured} />
      </main>

      <SiteFooter />
    </div>
  )
}

export default HomePage
