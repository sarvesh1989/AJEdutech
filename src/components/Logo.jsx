import { Link } from 'react-router-dom'

// `dark` kept for API compatibility; the logo image has its own dark background.
// eslint-disable-next-line no-unused-vars
export default function Logo({ dark = false, className = 'h-12 sm:h-14' }) {
  return (
    <Link to="/" className="flex shrink-0 items-center" aria-label="AJ Edutech home">
      <img
        src="/logo-640.jpg"
        srcSet="/logo-640.jpg 640w, /logo.jpg 1280w"
        sizes="200px"
        alt="AJ Edutech — Learn Today • Build Skills • Create Tomorrow"
        width="1280"
        height="739"
        className={`${className} w-auto rounded-lg object-contain`}
        decoding="async"
      />
    </Link>
  )
}
