import { LayoutDashboard, Utensils, Tags, Armchair, ClipboardList, X, ChefHat, User, Users,} from 'lucide-react'

const navigation = [
  {
    label: 'Dashboard',
    icon: LayoutDashboard,
    page: 'dashboard',
    disabled: true,
  },
  {
    label: 'Menu List',
    icon: Utensils,
    page: 'menu',
    disabled: false,
  },
  {
    label: 'Categories',
    icon: Tags,
    page: 'categories',
    disabled: true,
  },
  {
    label: 'Tables',
    icon: Armchair,
    page: 'tables',
    disabled: false,
  },
  {
    label: 'Orders',
    icon: ClipboardList,
    page: 'orders',
    disabled: true,
  },
  {
    label: 'Group',
    icon: Users,
    page: "group",
    disabled: false,
  }
]

function Sidebar({ currentPage, onNavigate, isOpen, onClose }) {
  return (
    <>
      {isOpen && (
        <button
          type="button"
          aria-label="Close navigation"
          onClick={onClose}
          className="fixed inset-0 z-40 bg-black/50 md:hidden"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col bg-secondary text-white transition-transform duration-300
          ${isOpen ? 'translate-x-0' : '-translate-x-full'}
          md:translate-x-0`}
      >
        <div className="flex h-20 items-center justify-between border-b border-white/10 px-6">
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-primary p-2">
              <ChefHat size={23} />
            </div>

            <div>
              <h1 className="font-heading text-lg font-bold">
                Restaurant
              </h1>
              <p className="text-xs text-gray-400">
                Management System
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-2 text-gray-300 hover:bg-white/10 md:hidden"
            aria-label="Close sidebar"
          >
            <X size={20} />
          </button>
        </div>

        <div className="flex-1 px-4 py-6">

          <nav className="space-y-2">
            {navigation.map((item) => {
              const Icon = item.icon
              const active = currentPage === item.page

              return (
                <button
                  key={item.page}
                  type="button"
                  disabled={item.disabled}
                  onClick={() => {
                    onNavigate(item.page)
                    onClose()
                  }}
                  className={`flex w-full items-center gap-3 rounded-lg px-3 py-3 text-left text-sm font-medium transition
                    ${
                      active
                        ? 'bg-primary text-white shadow-sm'
                        : item.disabled
                          ? 'cursor-not-allowed text-gray-500'
                          : 'text-gray-300 hover:bg-white/10 hover:text-white'
                    }`}
                >
                  <Icon size={19} />
                  <span>{item.label}</span>

                  {item.disabled && (
                    <span className="ml-auto text-[10px] text-gray-500">
                      To be added
                    </span>
                  )}
                </button>
              )
            })}
          </nav>
        </div>

        <div className="border-t border-white/10 p-5">
          <p className="text-sm font-medium text-white">
            Staff page
          </p>
        </div>
      </aside>
    </>
  )
}

export default Sidebar