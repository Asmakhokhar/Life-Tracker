
import { Bell, Search, UserRound } from "lucide-react";

function Header() {
  return (
    <header className="flex items-center justify-between border-b border-[#E7E5DF] pb-6">
      
      {/* Welcome */}
      <div>
        <p className="text-sm text-[#858B85]">
          Welcome back,
        </p>

        <h1 className="mt-1 text-2xl font-semibold text-[#343B35]">
          Good evening!
        </h1>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-5">

        <button
          aria-label="Search"
          className="text-[#777F78] transition-colors hover:text-[#343B35]"
        >
          <Search size={20} />
        </button>

        <button
          aria-label="Notifications"
          className="text-[#777F78] transition-colors hover:text-[#343B35]"
        >
          <Bell size={20} />
        </button>

        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#DCE8DF] text-[#343B35]">
          <UserRound size={20} />
        </div>

      </div>
    </header>
  );
}

export default Header;
