import React from 'react'

const FilterSection: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
  <div className="border-b border-secondary-100 pb-4">
    <p className="mb-3 text-sm font-semibold text-secondary-800">{title}</p>
    {children}
  </div>
)

const FiltersSidebar: React.FC = () => {
  return (
    <aside className="hidden w-64 shrink-0 space-y-6 rounded-lg border border-secondary-100 bg-white p-4 md:block">
      <FilterSection title="Date">
        <div className="flex flex-wrap gap-2 text-xs">
          <span className="rounded border border-secondary-200 px-2 py-1">Today</span>
          <span className="rounded border border-secondary-200 px-2 py-1">Tomorrow</span>
          <span className="rounded border border-secondary-200 px-2 py-1">This Week</span>
        </div>
      </FilterSection>
      <FilterSection title="More Filters">
        <div className="flex flex-wrap gap-2 text-xs">
          <span className="rounded bg-secondary-50 px-2 py-1">Good for dates</span>
          <span className="rounded bg-secondary-50 px-2 py-1">Fast filling</span>
          <span className="rounded bg-secondary-50 px-2 py-1">Outdoor</span>
        </div>
      </FilterSection>
      <FilterSection title="Price">
        <div className="text-xs text-secondary-600">$ - $$$</div>
      </FilterSection>
    </aside>
  )
}

export default FiltersSidebar


