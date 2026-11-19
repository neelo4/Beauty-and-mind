import { SITE_NAME } from '../lib/site'

// Renders the site name with the ampersand set in italic accent colour.
const Wordmark = () => {
  const [before, after] = SITE_NAME.split('&')
  if (after === undefined) return <>{SITE_NAME}</>

  return (
    <>
      {before.trimEnd()}{' '}
      <span className="font-light italic text-accent">&amp;</span> {after.trimStart()}
    </>
  )
}

export default Wordmark
