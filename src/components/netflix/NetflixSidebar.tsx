import { useState } from "react";
import { Link, useNavigate, useRouterState } from "@tanstack/react-router";
import {
  Home,
  Flame,
  Tv,
  Film,
  Plus,
  Clock,
  Bookmark,
  Download,
  User as UserIcon,
  Search,
} from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { DownloadsModal } from "./DownloadsModal";

export function NetflixSidebar({ onNavigate }: { onNavigate?: () => void }) {
  const navigate = useNavigate();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const searchStr = useRouterState({ select: (s) => s.location.searchStr });
  const { user } = useAuth();
  const [searchTerm, setSearchTerm] = useState("");
  const [downloadsOpen, setDownloadsOpen] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const q = searchTerm.trim();
    if (!q) return;
    onNavigate?.();
    navigate({ to: "/search", search: { q, page: 1 } });
  };

  const isHomeActive = pathname === "/";
  const isNewAndPopular = pathname === "/browse" && searchStr.includes("popularity");
  const isTvShows = pathname === "/browse" && searchStr.includes("type=tv");
  const isMovies = pathname === "/browse" && searchStr.includes("type=movie");
  const isWatchlist = pathname === "/watchlist";
  const isRecentlyAdded = pathname === "/browse" && searchStr.includes("order=latest");
  const isProfile = pathname === "/profile" || pathname.startsWith("/profile/");

  return (
    <>
      <aside className="w-full h-full p-5 flex flex-col justify-between overflow-y-auto no-scrollbar">
        <div className="space-y-6">
          {/* Brand Logo */}
          <div className="flex items-center justify-between">
            <Link to="/" className="inline-block transition-transform hover:scale-105">
              <span className="font-black text-2xl tracking-tighter text-[#E50914] select-none">
                ZENKAI
              </span>
            </Link>
          </div>

          {/* Search Pill Input */}
          <form onSubmit={handleSearch} className="relative">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 size-3.5 -translate-y-1/2 text-white/40" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search..."
              className="w-full rounded-full border border-white/10 bg-white/10 py-1.5 pr-3 pl-9 text-xs text-white placeholder-white/40 outline-none transition-all duration-200 hover:bg-white/15 focus:border-white/30 focus:bg-white/20"
            />
          </form>

          {/* Home Section */}
          <div>
            <p className="mb-2 px-2 text-[11px] font-semibold tracking-wider text-white/40 uppercase">
              Home
            </p>
            <nav className="space-y-1">
              <Link
                to="/"
                onClick={onNavigate}
                className={`flex items-center gap-3 rounded-xl px-3.5 py-2 text-xs font-medium transition-all ${
                  isHomeActive
                    ? "bg-white/15 text-white shadow-sm"
                    : "text-white/65 hover:bg-white/5 hover:text-white"
                }`}
              >
                <Home className="size-4 shrink-0" />
                <span>Home</span>
              </Link>

              <Link
                to="/browse"
                search={{ genre: "", type: "", order: "popularity", page: 1 }}
                onClick={onNavigate}
                className={`flex items-center gap-3 rounded-xl px-3.5 py-2 text-xs font-medium transition-all ${
                  isNewAndPopular
                    ? "bg-white/15 text-white shadow-sm"
                    : "text-white/65 hover:bg-white/5 hover:text-white"
                }`}
              >
                <Flame className="size-4 shrink-0" />
                <span>New & Popular</span>
              </Link>

              <Link
                to="/browse"
                search={{ genre: "", type: "tv", order: "popularity", page: 1 }}
                onClick={onNavigate}
                className={`flex items-center gap-3 rounded-xl px-3.5 py-2 text-xs font-medium transition-all ${
                  isTvShows
                    ? "bg-white/15 text-white shadow-sm"
                    : "text-white/65 hover:bg-white/5 hover:text-white"
                }`}
              >
                <Tv className="size-4 shrink-0" />
                <span>TV Shows</span>
              </Link>

              <Link
                to="/browse"
                search={{ genre: "", type: "movie", order: "popularity", page: 1 }}
                onClick={onNavigate}
                className={`flex items-center gap-3 rounded-xl px-3.5 py-2 text-xs font-medium transition-all ${
                  isMovies
                    ? "bg-white/15 text-white shadow-sm"
                    : "text-white/65 hover:bg-white/5 hover:text-white"
                }`}
              >
                <Film className="size-4 shrink-0" />
                <span>Movies</span>
              </Link>

              <Link
                to="/watchlist"
                onClick={onNavigate}
                className={`flex items-center gap-3 rounded-xl px-3.5 py-2 text-xs font-medium transition-all ${
                  isWatchlist
                    ? "bg-white/15 text-white shadow-sm"
                    : "text-white/65 hover:bg-white/5 hover:text-white"
                }`}
              >
                <Plus className="size-4 shrink-0" />
                <span>My List</span>
              </Link>
            </nav>
          </div>

          {/* Library Section */}
          <div>
            <p className="mb-2 px-2 text-[11px] font-semibold tracking-wider text-white/40 uppercase">
              Library
            </p>
            <nav className="space-y-1">
              <Link
                to="/browse"
                search={{ genre: "", type: "", order: "latest", page: 1 }}
                onClick={onNavigate}
                className={`flex items-center gap-3 rounded-xl px-3.5 py-2 text-xs font-medium transition-all ${
                  isRecentlyAdded
                    ? "bg-white/15 text-white shadow-sm"
                    : "text-white/65 hover:bg-white/5 hover:text-white"
                }`}
              >
                <Clock className="size-4 shrink-0" />
                <span>Recently Added</span>
              </Link>

              <Link
                to="/watchlist"
                onClick={onNavigate}
                className={`flex items-center gap-3 rounded-xl px-3.5 py-2 text-xs font-medium transition-all ${
                  isWatchlist
                    ? "bg-white/15 text-white shadow-sm"
                    : "text-white/65 hover:bg-white/5 hover:text-white"
                }`}
              >
                <Bookmark className="size-4 shrink-0" />
                <span>Watch Later</span>
              </Link>

              <button
                type="button"
                onClick={() => {
                  onNavigate?.();
                  setDownloadsOpen(true);
                }}
                className="flex w-full items-center gap-3 rounded-xl px-3.5 py-2 text-left text-xs font-medium text-white/65 transition-all hover:bg-white/5 hover:text-white"
              >
                <Download className="size-4 shrink-0" />
                <span>Downloads</span>
              </button>

              <Link
                to={user ? "/profile" : "/auth"}
                onClick={onNavigate}
                className={`flex items-center gap-3 rounded-xl px-3.5 py-2 text-xs font-medium transition-all ${
                  isProfile
                    ? "bg-white/15 text-white shadow-sm"
                    : "text-white/65 hover:bg-white/5 hover:text-white"
                }`}
              >
                <UserIcon className="size-4 shrink-0" />
                <span>My Account</span>
              </Link>
            </nav>
          </div>
        </div>
      </aside>

      <DownloadsModal open={downloadsOpen} onOpenChange={setDownloadsOpen} />
    </>
  );
}
