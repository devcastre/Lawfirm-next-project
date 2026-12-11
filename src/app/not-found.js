
import Link from 'next/link'

export default function NotFoundPage() {
  return (
    <main className="container-fluid min-vh-100 d-flex align-items-center justify-content-center text-white px-3">

      <div className="d-flex flex-column align-items-center text-center w-100" style={{ maxWidth: '480px' }}>

        <h1
          className="fw-bold mb-3 text-white-50"
          style={{
            fontSize: 'clamp(5rem, 15vw, 9rem)',
            letterSpacing: '-0.07em',
            lineHeight: 1,
            opacity: 0.2,
          }}
        >
          404
        </h1>

        <h2 className="fw-semibold mb-3">
          Page not found
        </h2>

        <p className="text-white-50 mb-4">
          The page you're looking for doesn't exist, may have been moved,
          or is temporarily unavailable.
        </p>


        <Link
          href="/"
          className="btn btn-outline-light rounded-pill px-4 py-2"
        >
          Back to Home
        </Link>


        <small className="text-white-50 mt-5">
          Error code: 404
        </small>

      </div>
    </main>
  )
}
