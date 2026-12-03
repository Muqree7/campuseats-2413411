import { useEffect, useMemo } from 'react'
import { Link, useParams, useSearchParams } from 'react-router'
import { useVendor } from '../hooks/useVendor.js'
import { useAuth } from '../hooks/useAuth.js'
import { useLocalStorage } from '../hooks/useLocalStorage.js'
import MenuList from '../components/MenuList.jsx'
import { Loading, ErrorMessage } from '../components/Status.jsx'

const CATEGORIES = ['Rice', 'Drinks', 'Fast Food', 'Noodles']

function VendorPage() {
  const { id } = useParams()
  const [searchParams, setSearchParams] = useSearchParams()
  const { user } = useAuth()
  const [savedCategory, setSavedCategory] = useLocalStorage(
    user ? `ce-category-${user.uid}` : 'ce-category-guest',
    'All'
  )

  const urlCat = searchParams.get('cat')
  const activeCategory = user ? (urlCat || savedCategory || 'All') : (urlCat || 'All')

  useEffect(() => {
    if (user && urlCat && urlCat !== savedCategory) {
      setSavedCategory(urlCat)
    }
  }, [user, urlCat, savedCategory, setSavedCategory])

  function handleSelectCategory(category) {
    if (category === 'All') {
      setSearchParams({}, { replace: true })
    } else {
      setSearchParams({ cat: category }, { replace: true })
    }
    if (user) {
      setSavedCategory(category)
    }
  }

  const { vendor, menu, loading, error } = useVendor(id, activeCategory)

  const shown = useMemo(() => {
    if (!vendor) return []
    return menu.map((item) => ({
      ...item,
      vendorName: vendor.name,
      vendorOwnerUid: vendor.ownerUid ?? null,
    }))
  }, [menu, vendor])

  if (loading) return <Loading />
  if (error) return <ErrorMessage message={error} onRetry={() => window.location.reload()} />
  if (!vendor) {
    return (
      <section>
        <h2 className="section-title">Vendor not found</h2>
        <p className="muted">
          There is no vendor called "{id}". <Link to="/">Back to vendors</Link>
        </p>
      </section>
    )
  }

  return (
    <section>
      <p><Link to="/">← All vendors</Link></p>
      <h2 className="section-title">{vendor.name}</h2>
      <p className="muted">{vendor.location} | {vendor.openHours}</p>

      <div style={{ marginBottom: '1rem', display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
        {['All', ...CATEGORIES].map((category) => {
          const isSelected = activeCategory === category
          return (
            <button
              key={category}
              type="button"
              className="btn"
              aria-pressed={isSelected}
              style={isSelected ? { fontWeight: 700, outline: '2px solid currentColor' } : undefined}
              onClick={() => handleSelectCategory(category)}
            >
              {category}
            </button>
          )
        })}
      </div>

      <MenuList items={shown} />
    </section>
  )
}

export default VendorPage