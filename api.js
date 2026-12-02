
const req = async (path, { method = 'GET', body } = {}) => {
  const token = localStorage.getItem('bss_token');
  const res = await fetch('/api' + path, {
    method,
    headers: { 'Content-Type': 'application/json', ...(token && { Authorization: `Bearer ${token}` }) },
    body: body && JSON.stringify(body),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || 'Error de conexión');
  return data;
};

export const api = {
  login: (b) => req('/auth/login', { method: 'POST', body: b }),
  register: (b) => req('/auth/register', { method: 'POST', body: b }),
  me: () => req('/auth/me'),
  setTutor: (es_tutor) => req('/auth/me/tutor', { method: 'PUT', body: { es_tutor } }),
  posts: (q) => req('/posts' + (q ? `?q=${encodeURIComponent(q)}` : '')),
  createPost: (b) => req('/posts', { method: 'POST', body: b }),
  deletePost: (id) => req(`/posts/${id}`, { method: 'DELETE' }),
  profile: () => req('/tutors/me/profile'),
  saveProfile: (b) => req('/tutors/me/profile', { method: 'PUT', body: b }),
  agenda: () => req('/tutors/me/agenda'),
  book: (tutorId, availability_id) => req(`/tutors/${tutorId}/bookings`, { method: 'POST', body: { availability_id } }),
  comment: (tutorId, b) => req(`/tutors/${tutorId}/comments`, { method: 'POST', body: b }),
};
