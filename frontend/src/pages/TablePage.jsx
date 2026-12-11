import { useEffect, useState } from 'react'
import { Plus, Pencil, Trash2, Armchair, X } from 'lucide-react'
import tableService from '../services/tableService'

const emptyForm = {
  table_number: '',
  capacity: '',
  status: 'Available',
}

function TablePage() {
  const [tables, setTables] = useState([])
  const [form, setForm] = useState(emptyForm)
  const [editingId, setEditingId] = useState(null)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  const fetchTables = async () => {
    try {
      setLoading(true)
      const data = await tableService.getAll()
      setTables(data)
      setError('')
    } catch (err) {
      console.error(err)
      setError('Failed to retrieve tables.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchTables()
  }, [])

  const handleChange = (event) => {
    const { name, value } = event.target

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }))
  }

  const handleAdd = () => {
    setEditingId(null)
    setForm(emptyForm)
    setError('')
    setIsModalOpen(true)
  }

  const handleEdit = (table) => {
    setEditingId(table.id)

    setForm({
      table_number: String(table.table_number),
      capacity: String(table.capacity),
      status: table.status,
    })

    setError('')
    setIsModalOpen(true)
  }

  const handleSubmit = async (event) => {
    event.preventDefault()

    try {
      setSaving(true)
      setError('')

      const tableData = {
        table_number: Number(form.table_number),
        capacity: Number(form.capacity),
        status: form.status,
      }

      if (editingId !== null) {
        await tableService.update(editingId, tableData)
      } else {
        await tableService.create(tableData)
      }

      setIsModalOpen(false)
      setForm(emptyForm)
      setEditingId(null)

      await fetchTables()
    } catch (err) {
      console.error(err)

      const responseData = err.response?.data

      if (responseData) {
        const messages = Object.values(responseData).flat()
        setError(messages.join(' '))
      } else {
        setError('Failed to save table. Please try again.')
      }
    } finally {
      setSaving(false)
    }
  }

  const handleDelete = async (table) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete Table ${table.table_number}?`
    )

    if (!confirmed) return

    try {
      setError('')
      await tableService.remove(table.id)
      await fetchTables()
    } catch (err) {
      console.error(err)
      setError('Failed to delete table.')
    }
  }

  const availableCount = tables.filter(
    (table) => table.status === 'Available'
  ).length

  const occupiedCount = tables.filter(
    (table) => table.status === 'Occupied'
  ).length

  return (
    <div className="min-h-screen bg-background p-6 md:p-8">
      <div className="mx-auto max-w-6xl">

        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-secondary">
              Table Management
            </h1>
          </div>

          <button
            onClick={handleAdd}
            className="flex items-center gap-2 rounded-lg bg-primary px-4 py-2.5 font-medium text-white hover:opacity-90"
          >
            <Plus size={18} />
            Add Table
          </button>
        </div>

        <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="bg-white p-5 shadow-sm">
            <p className="text-sm text-gray-500">Total Tables</p>
            <p className="mt-2 text-3xl font-bold text-secondary">
              {tables.length}
            </p>
          </div>

          <div className="bg-white p-5 shadow-sm">
            <p className="text-sm text-gray-500">Available</p>
            <p className="mt-2 text-3xl font-bold text-available">
              {availableCount}
            </p>
          </div>

          <div className="bg-white p-5 shadow-sm">
            <p className="text-sm text-gray-500">Occupied</p>
            <p className="mt-2 text-3xl font-bold text-secondary">
              {occupiedCount}
            </p>
          </div>
        </div>

        {error && !isModalOpen && (
          <div className="mb-5 rounded-lg bg-red-50 p-3 text-sm text-cancel">
            {error}
          </div>
        )}

        <section className="rounded-xl bg-white p-6 shadow-sm">
          <div className="mb-5">
            <h2 className="text-xl font-semibold text-secondary">
              Restaurant Tables
            </h2>
          </div>

          {loading ? (
            <p className="text-gray-500">Loading tables...</p>
          ) : tables.length === 0 ? (
            <div className="py-12 text-center">
              <Armchair className="mx-auto mb-3 text-gray-400" size={40} />
              <p className="font-medium text-secondary">
                No tables found
              </p>
              <p className="mt-1 text-sm text-gray-500">
                Add a table.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {tables.map((table) => (
                <div
                  key={table.id}
                  className="rounded-xl border border-gray-200 p-5 transition hover:shadow-md"
                >
                  <div className="mb-4 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Armchair className="text-secondary" size={22} />
                      <h3 className="font-semibold text-secondary">
                        Table {table.table_number}
                      </h3>
                    </div>

                    <span
                      className={`rounded-full px-3 py-1 text-xs font-medium ${
                        table.status === 'Available'
                          ? 'bg-green-100 text-available'
                          : 'bg-gray-200 text-secondary'
                      }`}
                    >
                      {table.status}
                    </span>
                  </div>

                  <p className="mb-5 text-sm text-gray-500">
                    Capacity: {table.capacity} seats
                  </p>

                  <div className="flex gap-2 border-t border-gray-100 pt-4">
                    <button
                      onClick={() => handleEdit(table)}
                      className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-orange-50 py-2 text-sm font-medium text-primary hover:bg-orange-100"
                    >
                      <Pencil size={15} />
                      Edit
                    </button>

                    <button
                      onClick={() => handleDelete(table)}
                      className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-red-50 py-2 text-sm font-medium text-cancel hover:bg-red-100"
                    >
                      <Trash2 size={15} />
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
            <div className="w-full max-w-md rounded-xl bg-white p-6 shadow-xl">

              <div className="mb-6 flex items-center justify-between">
                <h2 className="text-xl font-semibold text-secondary">
                  {editingId !== null ? 'Edit Table' : 'Add New Table'}
                </h2>

                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="rounded-lg p-1 text-gray-500 hover:bg-gray-100"
                  aria-label="Close modal"
                >
                  <X size={20} />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">

                <div>
                  <label className="mb-1 block text-sm font-medium text-secondary">
                    Table Number
                  </label>
                  <input
                    type="number"
                    name="table_number"
                    value={form.table_number}
                    onChange={handleChange}
                    min="1"
                    required
                    className="w-full rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-primary"
                    placeholder="e.g. 5"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-sm font-medium text-secondary">
                    Seating Capacity
                  </label>
                  <input
                    type="number"
                    name="capacity"
                    value={form.capacity}
                    onChange={handleChange}
                    min="1"
                    required
                    className="w-full rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-primary"
                    placeholder="e.g. 4"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-sm font-medium text-secondary">
                    Status
                  </label>
                  <select
                    name="status"
                    value={form.status}
                    onChange={handleChange}
                    className="w-full rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-primary"
                  >
                    <option value="Available">Available</option>
                    <option value="Occupied">Occupied</option>
                  </select>
                </div>

                {error && (
                  <p className="rounded-lg bg-red-50 p-3 text-sm text-cancel">
                    {error}
                  </p>
                )}

                <div className="flex justify-end gap-3 pt-3">
                  <button
                    type="button"
                    onClick={() => setIsModalOpen(false)}
                    className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-secondary hover:bg-gray-50"
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    disabled={saving}
                    className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-white hover:opacity-90 disabled:opacity-50"
                  >
                    {saving
                      ? 'Saving...'
                      : editingId !== null
                        ? 'Save Changes'
                        : 'Add Table'}
                  </button>
                </div>

              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default TablePage