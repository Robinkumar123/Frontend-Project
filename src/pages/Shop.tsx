import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faFilter, faXmark } from '@fortawesome/free-solid-svg-icons';
import { products } from '../data/products';
import ProductCard from '../components/ProductCard';
import type { Category } from '../types';

const CATEGORIES: { value: Category; label: string }[] = [
  { value: 'sneakers', label: 'Sneakers' },
  { value: 'apparel', label: 'Apparel' },
  { value: 'accessories', label: 'Accessories' },
];

type SortKey = 'featured' | 'price-asc' | 'price-desc' | 'rating';

export default function Shop() {
  const [params, setParams] = useSearchParams();
  const activeCategory = params.get('category') as Category | null;
  const query = params.get('q') ?? '';
  const [sort, setSort] = useState<SortKey>('featured');
  const [maxPrice, setMaxPrice] = useState(220);
  const [showFiltersMobile, setShowFiltersMobile] = useState(false);

  const toggleCategory = (cat: Category) => {
    const next = new URLSearchParams(params);
    if (activeCategory === cat) next.delete('category');
    else next.set('category', cat);
    setParams(next);
  };

  const clearFilters = () => {
    setParams({});
    setMaxPrice(220);
    setSort('featured');
  };

  const filtered = useMemo(() => {
    let list = products.filter((p) => p.price <= maxPrice);
    if (activeCategory) list = list.filter((p) => p.category === activeCategory);
    if (query) {
      const q = query.toLowerCase();
      list = list.filter((p) => p.name.toLowerCase().includes(q) || p.brand.toLowerCase().includes(q));
    }
    switch (sort) {
      case 'price-asc':
        list = [...list].sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        list = [...list].sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        list = [...list].sort((a, b) => b.rating - a.rating);
        break;
      default:
        list = [...list].sort((a, b) => Number(b.isDrop) - Number(a.isDrop));
    }
    return list;
  }, [activeCategory, query, sort, maxPrice]);

  const FilterPanel = (
    <div className="filter-panel">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <span className="footer-heading mb-0">Filters</span>
        <button className="btn-vault-ghost btn-vault" onClick={clearFilters}>
          Clear
        </button>
      </div>
      <div className="mb-4">
        <span className="form-label-vault">Category</span>
        {CATEGORIES.map((c) => (
          <div className="form-check mb-2" key={c.value}>
            <input
              className="form-check-input"
              type="checkbox"
              id={`cat-${c.value}`}
              checked={activeCategory === c.value}
              onChange={() => toggleCategory(c.value)}
            />
            <label className="form-check-label text-muted-v" htmlFor={`cat-${c.value}`}>
              {c.label}
            </label>
          </div>
        ))}
      </div>
      <div>
        <span className="form-label-vault">Max price: ${maxPrice}</span>
        <input
          type="range"
          min={30}
          max={220}
          step={10}
          value={maxPrice}
          onChange={(e) => setMaxPrice(Number(e.target.value))}
          className="form-range"
        />
      </div>
    </div>
  );

  return (
    <section className="section-tight">
      <div className="container-v">
        <div className="d-flex justify-content-between align-items-end mb-4 flex-wrap gap-3">
          <div>
            <span className="eyebrow mb-2 d-inline-flex">{query ? `Results for "${query}"` : 'Catalog'}</span>
            <h1 className="font-display" style={{ fontSize: '2rem' }}>
              {activeCategory ? CATEGORIES.find((c) => c.value === activeCategory)?.label : 'All Drops'}
            </h1>
            <p className="text-muted-v small mb-0">{filtered.length} items</p>
          </div>
          <div className="d-flex align-items-center gap-2">
            <button className="btn-vault btn-vault-outline d-lg-none" onClick={() => setShowFiltersMobile((s) => !s)}>
              <FontAwesomeIcon icon={showFiltersMobile ? faXmark : faFilter} /> Filters
            </button>
            <select
              className="form-select form-select-vault"
              style={{ width: 190 }}
              value={sort}
              onChange={(e) => setSort(e.target.value as SortKey)}
              aria-label="Sort products"
            >
              <option value="featured">Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Top Rated</option>
            </select>
          </div>
        </div>

        <div className="row g-4">
          <div className={`col-lg-3 ${showFiltersMobile ? 'd-block' : 'd-none'} d-lg-block`}>{FilterPanel}</div>
          <div className="col-lg-9">
            {filtered.length === 0 ? (
              <div className="empty-state">
                <div className="empty-icon"><FontAwesomeIcon icon={faFilter} /></div>
                <h4 className="font-display mb-2" style={{ fontSize: '1.3rem' }}>Nothing matches those filters</h4>
                <p className="text-muted-v mb-4">Try widening your price range or clearing filters.</p>
                <button className="btn-vault btn-vault-primary" onClick={clearFilters}>
                  Clear filters
                </button>
              </div>
            ) : (
              <div className="row g-4">
                {filtered.map((p) => (
                  <div className="col-6 col-md-4" key={p.id}>
                    <ProductCard product={p} />
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
