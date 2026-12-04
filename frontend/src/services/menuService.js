import api from './api'

const getAll = async () => {
  const response = await api.get('/api/menu/')
  return response.data
}

const create = async (menuItem) => {
  const response = await api.post('/api/menu/', menuItem)
  return response.data
}

const update = async (id, menuItem) => {
  const response = await api.patch(`/api/menu/${id}/`, menuItem)
  return response.data
}

const remove = async (id) => {
  await api.delete(`/api/menu/${id}/`)
}

const menuService = {
  getAll,
  create,
  update,
  remove,
}

export default menuService