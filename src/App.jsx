import { useState } from "react"
import { Search, Film, Moon, Sun, X, Star, Calendar, Tags, Play, Loader2 } from "lucide-react"

const PLACEHOLDER_POSTER = "https://placehold.co/300x450/1a1a2e/eaeaea?text=No+Poster"

export default function App() {
  const [dark, setDark] = useState(true)
  const [query, setQuery] = useState("")
  const [movies, setMovies] = useState([])
  const [selected, setSelected] = useState(null)
  const [loading, setLoading] = useState(false)
  const [detailLoading, setDetailLoading] = useState(false)
  const [modalOpen, setModalOpen] = useState(false)

  const API_KEY = "5f493949"

  const searchMovies = async () => {
    if (!query.trim()) return
    setLoading(true)
    setMovies([])
    try {
      const res = await fetch(`https://www.omdbapi.com/?s=${encodeURIComponent(query)}&apikey=${API_KEY}`)
      const data = await res.json()
      setMovies(data.Search || [])
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const getDetail = async (id) => {
    setDetailLoading(true)
    setModalOpen(true)
    setSelected(null)
    try {
      const res = await fetch(`https://www.omdbapi.com/?i=${id}&apikey=${API_KEY}`)
      const data = await res.json()
      setSelected(data)
    } catch (err) {
      console.error(err)
    } finally {
      setDetailLoading(false)
    }
  }

  const closeDetail = () => {
    setModalOpen(false)
    setTimeout(() => setSelected(null), 300)
  }

  const handleKeyDown = (e) => {
    if (e.key === "Enter") searchMovies()
  }

  return (
    <div className={dark ? "dark" : ""}>
      <div className={`min-h-screen transition-all duration-300 ${dark ? "bg-grid-dark text-white" : "bg-grid-light text-[#111111]"}`}>

        {/* Navbar */}
        <nav className={`sticky top-0 z-40 backdrop-blur-lg border-b transition-colors ${
          dark ? "bg-[#0F0F0F]/95 border-[#2A2A2A]" : "bg-[#E5E5E5]/95 border-[#D1D5DB]"
        }`}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
              <div className="flex items-center gap-3">
                <div className={`p-2 rounded-xl ${dark ? "bg-[#1A1A1A] border border-[#2A2A2A]" : "bg-[#FFFFFF] border border-[#D1D5DB]"}`}>
                  <Film className={`w-6 h-6 ${dark ? "text-[#9CA3AF]" : "text-[#6B7280]"}`} strokeWidth={2} />
                </div>
                <h1 className="text-xl font-bold tracking-tight text-[#111111] dark:text-white">
                  Film by Lomine
                </h1>
              </div>

              <button
                onClick={() => setDark(!dark)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl border font-medium transition-all duration-200 ${
                  dark
                    ? "border-[#2A2A2A] bg-[#1A1A1A] text-white hover:bg-[#2A2A2A]"
                    : "border-[#D1D5DB] bg-[#FFFFFF] text-[#111111] hover:bg-[#D4D4D4]"
                }`}
                aria-label={dark ? "Mode terang" : "Mode gelap"}
              >
                {dark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
                {dark ? "Light" : "Dark"}
              </button>
            </div>
          </div>
        </nav>

        {/* Search Section */}
        <div className="px-4 py-10 sm:py-14">
          <div className="max-w-2xl mx-auto">
            <div className={`flex gap-0 rounded-2xl overflow-hidden border ${
              dark ? "border-[#2A2A2A] bg-[#1A1A1A]" : "border-[#D1D5DB] bg-[#FFFFFF] shadow-lg"
            }`}>
              <input
                type="text"
                placeholder="Cari film..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={handleKeyDown}
                className={`flex-1 px-5 py-3.5 outline-none placeholder-[#6B7280] dark:placeholder-[#9CA3AF] ${
                  dark ? "bg-[#1A1A1A] text-white" : "bg-[#FFFFFF] text-[#111111]"
                }`}
              />
              <button
                onClick={searchMovies}
                disabled={loading}
                className={`px-6 py-3.5 font-medium flex items-center gap-2 transition-colors disabled:opacity-70 ${
                  dark
                    ? "bg-white text-[#0F0F0F] hover:bg-[#E5E5E5]"
                    : "bg-[#111111] text-white hover:bg-[#2A2A2A]"
                }`}
              >
                {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Search className="w-5 h-5" />}
                Search
              </button>
            </div>
          </div>
        </div>

        {/* Movie Grid */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">
          {movies.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {movies.map((movie, i) => (
                <div
                  key={movie.imdbID}
                  className={`group rounded-2xl overflow-hidden border shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer ${
                    dark
                      ? "bg-[#1A1A1A] border-[#2A2A2A] hover:border-[#3A3A3A]"
                      : "bg-[#FFFFFF] border-[#D1D5DB] hover:border-[#9CA3AF]"
                  }`}
                  style={{ animationDelay: `${i * 50}ms` }}
                  onClick={() => getDetail(movie.imdbID)}
                >
                  <div className="relative overflow-hidden aspect-[2/3] bg-[#D4D4D4] dark:bg-[#1F1F1F]">
                    <img
                      src={movie.Poster !== "N/A" ? movie.Poster : PLACEHOLDER_POSTER}
                      alt={movie.Title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors flex items-center justify-center">
                      <Play className="w-14 h-14 text-white opacity-0 group-hover:opacity-100 transition-opacity drop-shadow-lg" fill="white" />
                    </div>
                  </div>
                  <div className="p-4">
                    <h2 className={`font-semibold text-lg mb-1 line-clamp-2 transition-colors ${
                      dark ? "text-white group-hover:text-[#9CA3AF]" : "text-[#111111] group-hover:text-[#6B7280]"
                    }`}>
                      {movie.Title}
                    </h2>
                    <p className={`text-sm ${dark ? "text-[#9CA3AF]" : "text-[#6B7280]"}`}>{movie.Year}</p>
                    <button
                      onClick={(e) => { e.stopPropagation(); getDetail(movie.imdbID); }}
                      className={`mt-3 w-full py-2.5 rounded-lg border font-medium text-sm transition-colors flex items-center justify-center gap-2 ${
                        dark
                          ? "border-[#2A2A2A] text-[#9CA3AF] hover:bg-[#2A2A2A]"
                          : "border-[#D1D5DB] text-[#111111] hover:bg-[#E5E5E5]"
                      }`}
                    >
                      <Play className="w-4 h-4" />
                      Detail
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
          {!loading && movies.length === 0 && query && (
            <p className={`text-center py-12 ${dark ? "text-[#9CA3AF]" : "text-[#6B7280]"}`}>
              Tidak ada film ditemukan.
            </p>
          )}
        </div>

        {/* Detail Modal with Animation */}
        {modalOpen && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center px-4 py-6"
            onClick={closeDetail}
          >
            <div
              className="absolute inset-0 bg-black/70 backdrop-blur-sm animate-fade-in"
              aria-hidden="true"
            />
            <div
              className={`relative max-w-2xl w-full max-h-[90vh] overflow-y-auto rounded-2xl border shadow-2xl animate-modal-in ${
                dark ? "bg-[#1A1A1A] border-[#2A2A2A]" : "bg-[#FFFFFF] border-[#D1D5DB]"
              }`}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={closeDetail}
                className={`absolute top-4 right-4 z-10 p-2 rounded-full transition-colors ${
                  dark ? "bg-[#2A2A2A] hover:bg-[#3A3A3A]" : "bg-[#E5E5E5] hover:bg-[#D4D4D4]"
                }`}
                aria-label="Tutup"
              >
                <X className={`w-5 h-5 ${dark ? "text-white" : "text-[#111111]"}`} />
              </button>

              {detailLoading ? (
                <div className="flex flex-col items-center justify-center py-24 gap-4">
                  <Loader2 className={`w-12 h-12 animate-spin ${dark ? "text-[#9CA3AF]" : "text-[#6B7280]"}`} />
                  <p className={dark ? "text-[#9CA3AF]" : "text-[#6B7280]"}>Memuat detail...</p>
                </div>
              ) : selected ? (
                <div>
                  <div className="relative h-80 sm:h-96 overflow-hidden">
                    <img
                      src={selected.Poster !== "N/A" ? selected.Poster : PLACEHOLDER_POSTER}
                      alt={selected.Title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0F0F0F] via-[#0F0F0F]/30 to-transparent" />
                    <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                      <h2 className="text-2xl sm:text-3xl font-bold mb-2">{selected.Title}</h2>
                      <div className="flex flex-wrap gap-3 text-sm text-[#9CA3AF]">
                        <span className="flex items-center gap-1">
                          <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
                          {selected.imdbRating !== "N/A" ? selected.imdbRating : "-"}/10
                        </span>
                        <span className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          {selected.Year}
                        </span>
                        {selected.Runtime !== "N/A" && <span>{selected.Runtime}</span>}
                      </div>
                    </div>
                  </div>
                  <div className="p-6 space-y-4">
                    {selected.Genre !== "N/A" && (
                      <div className="flex items-start gap-2">
                        <Tags className={`w-5 h-5 mt-0.5 flex-shrink-0 ${dark ? "text-[#9CA3AF]" : "text-[#6B7280]"}`} />
                        <p className={dark ? "text-[#9CA3AF]" : "text-[#6B7280]"}>
                          <span className={`font-medium ${dark ? "text-white" : "text-[#111111]"}`}>Genre:</span> {selected.Genre}
                        </p>
                      </div>
                    )}
                    {selected.Plot !== "N/A" && (
                      <p className={`leading-relaxed ${dark ? "text-[#9CA3AF]" : "text-[#6B7280]"}`}>
                        {selected.Plot}
                      </p>
                    )}
                    {selected.Director !== "N/A" && (
                      <p className={`text-sm ${dark ? "text-[#9CA3AF]" : "text-[#6B7280]"}`}>
                        <span className="font-medium">Director:</span> {selected.Director}
                      </p>
                    )}
                    {selected.Actors !== "N/A" && (
                      <p className={`text-sm ${dark ? "text-[#9CA3AF]" : "text-[#6B7280]"}`}>
                        <span className="font-medium">Cast:</span> {selected.Actors}
                      </p>
                    )}
                  </div>
                </div>
              ) : null}
            </div>
          </div>
        )}

        {/* Footer - Pembuat Lomine */}
        <footer className={`fixed bottom-0 left-0 right-0 py-3 backdrop-blur border-t ${
          dark ? "bg-[#0F0F0F]/95 border-[#2A2A2A]" : "bg-[#E5E5E5]/95 border-[#D1D5DB]"
        }`}>
          <div className="max-w-7xl mx-auto px-4 text-center">
            <p className={`text-sm ${dark ? "text-[#9CA3AF]" : "text-[#6B7280]"}`}>
              Dibuat dengan ❤️ oleh <span className={`font-semibold ${dark ? "text-white" : "text-[#111111]"}`}>Lomine</span>
            </p>
          </div>
        </footer>
      </div>
    </div>
  )
}
