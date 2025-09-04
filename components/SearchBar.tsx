"use client"
import { useState } from 'react'

export default function SearchBar() {
  const [query, setQuery] = useState('')
  return (
    <div className="w-full rounded-full bg-white shadow-md ring-1 ring-secondary/10 px-4 py-2 flex items-center gap-3">
      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search city, venue, comedian..."
        className="flex-1 bg-transparent outline-none text-secondary placeholder-secondary/50"
      />
      <button className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2 text-white hover:brightness-95">
        <span>Search</span>
      </button>
    </div>
  )
}


