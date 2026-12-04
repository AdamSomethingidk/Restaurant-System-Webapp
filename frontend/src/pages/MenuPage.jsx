import { useEffect, useState } from 'react'
import menuService from '../services/menuService'

const emptyForm = {
  name: '',
  category: '',
  price: '',
  is_available: true,
}

function MenuPage() {
  const [menuItems, setMenuItems] = useState([])
  const [form, setForm] = useState(emptyForm)
  const [editingId, setEditingId] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  // Retrieve menu items when the page loads
  const fetchMenu = async () => {
    try {
      setLoading(true)
      const data = await menuService.getAll()
      setMenuItems(data)
      setError('')
    } catch (err) {
      console.error(err)
      setError('Failed to retrieve menu items.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchMenu()
  }, [])

  // Update form fields
  const handleChange = (event) => {
    const { name, value, type, checked } = event.target

    setForm({
      ...form,
      [name]: type === 'checkbox' ? checked : value,
    })
  }

  // Add or update a menu item
  const handleSubmit = async (event) => {
    event.preventDefault()

    try {
      const menuData = {
        ...form,
        price: Number(form.price),
      }

      if (editingId !== null) {
        await menuService.update(editingId, menuData)
      } else {
        await menuService.create(menuData)
      }

      setForm(emptyForm)
      setEditingId(null)
      await fetchMenu()
    } catch (err) {
      console.error(err)
      setError('Failed to save menu item. Please check your input.')
    }
  }

  // Load an existing item into the form
  const handleEdit = (item) => {
    setEditingId(item.id)

    setForm({
      name: item.name,
      category: item.category,
      price: item.price,
      is_available: item.is_available,
    })
  }

  // Delete a menu item
  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      'Are you sure you want to delete this menu item?'
    )

    if (!confirmed) return

    try {
      await menuService.remove(id)
      await fetchMenu()
    } catch (err) {
      console.error(err)
      setError('Failed to delete menu item.')
    }
  }

  const handleCancelEdit = () => {
    setEditingId(null)
    setForm(emptyForm)
  }

  return (
    <div className="min-h-screen bg-background p-8">
      <div className="mx-auto max-w-6xl">

        {/* Page heading */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-secondary">
            Menu Management
          </h1>
          <p className="mt-2 text-gray-500">
            Manage your restaurant's food and beverage menu.
          </p>
        </div>

        {/* Add / Edit form */}
        <section className="mb-8 rounded-xl bg-white p-6 shadow-sm">
          <h2 className="mb-5 text-xl font-semibold text-secondary">
            {editingId !== null ? 'Edit Menu Item' : 'Add New Menu Item'}
          </h2>

          <form onSubmit={handleSubmit}>
            <div className="grid gap-4 md:grid-cols-2">

              <div>
                <label className="mb-1 block text-sm font-medium">
                  Item Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  required
                  className="w-full rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-primary"
                  placeholder="e.g. Fried Rice"
                />
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium">
                  Category
                </label>
                <input
                  type="text"
                  name="category"
                  value={form.category}
                  onChange={handleChange}
                  required
                  className="w-full rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-primary"
                  placeholder="e.g. Main Course"
                />
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium">
                  Price
                </label>
                <input
                  type="number"
                  name="price"
                  value={form.price}
                  onChange={handleChange}
                  min="0"
                  step="0.01"
                  required
                  className="w-full rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-primary"
                  placeholder="e.g. 25000"
                />
              </div>

              <div className="flex items-center gap-2 pt-6">
                <input
                  type="checkbox"
                  name="is_available"
                  checked={form.is_available}
                  onChange={handleChange}
                  id="is_available"
                  className="h-4 w-4 accent-primary"
                />
                <label htmlFor="is_available" className="text-sm">
                  Available for ordering
                </label>
              </div>
            </div>

            <div className="mt-6 flex gap-3">
              <button
                type="submit"
                className="rounded-lg bg-primary px-5 py-2 font-medium text-white hover:opacity-90"
              >
                {editingId !== null ? 'Save Changes' : 'Add Menu Item'}
              </button>

              {editingId !== null && (
                <button
                  type="button"
                  onClick={handleCancelEdit}
                  className="rounded-lg border border-gray-300 px-5 py-2 font-medium text-secondary hover:bg-gray-50"
                >
                  Cancel
                </button>
              )}
            </div>
          </form>
        </section>

        {/* Menu list */}
        <section className="rounded-xl bg-white p-6 shadow-sm">
          <h2 className="mb-5 text-xl font-semibold text-secondary">
            Menu Items
          </h2>

          {error && (
            <p className="mb-4 rounded-lg bg-red-50 p-3 text-sm text-cancel">
              {error}
            </p>
          )}

          {loading ? (
            <p className="text-gray-500">Loading menu...</p>
          ) : menuItems.length === 0 ? (
            <p className="text-gray-500">No menu items found.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b text-gray-500">
                    <th className="px-3 py-3">Name</th>
                    <th className="px-3 py-3">Category</th>
                    <th className="px-3 py-3">Price</th>
                    <th className="px-3 py-3">Availability</th>
                    <th className="px-3 py-3">Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {menuItems.map((item) => (
                    <tr key={item.id} className="border-b last:border-0">
                      <td className="px-3 py-4 font-medium text-secondary">
                        {item.name}
                      </td>

                      <td className="px-3 py-4">
                        {item.category}
                      </td>

                      <td className="px-3 py-4">
                        Rp {Number(item.price).toLocaleString('id-ID')}
                      </td>

                      <td className="px-3 py-4">
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-medium ${
                            item.is_available
                              ? 'bg-green-100 text-available'
                              : 'bg-red-100 text-cancel'
                          }`}
                        >
                          {item.is_available ? 'Available' : 'Unavailable'}
                        </span>
                      </td>

                      <td className="px-3 py-4">
                        <div className="flex gap-3">
                          <button
                            onClick={() => handleEdit(item)}
                            className="font-medium text-primary hover:underline"
                          >
                            Edit
                          </button>

                          <button
                            onClick={() => handleDelete(item.id)}
                            className="font-medium text-cancel hover:underline"
                          >
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>

      </div>
    </div>
  )
}

export default MenuPage