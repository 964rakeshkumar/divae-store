import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="page">
      <div className="wrap">
        <p className="eyebrow">Divaé</p>
        <h1>This page is not here</h1>
        <p className="lede">The page you asked for may have moved.</p>
        <Link className="btn btn-primary" to="/">
          Return home
        </Link>
      </div>
    </div>
  )
}
