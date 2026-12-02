import { useAuth } from '../context/AuthContext.jsx';
import usePosts from '../hooks/usePosts.js';
import { api } from '../services/api.js';
import PostCard from '../components/PostCard.jsx';
import PostForm from '../components/PostForm.jsx';
import SearchPanel from '../components/SearchPanel.jsx';
import AgendaPanel from '../components/AgendaPanel.jsx';

const Home = () => {
  const { user } = useAuth();
  const { posts, q, setQ, reload } = usePosts();

  const run = (fn) => async (...a) => {
    try {
      await fn(...a);
      reload();
    } catch (x) {
      alert(x.message);
    }
  };

  const remove = run((id) => api.deletePost(id));
  const book = run(async (tid, aid) => {
    await api.book(tid, aid);
    alert('Tutoría reservada');
  });

  return (
    <main className="layout">
      <section className="feed">
        {user?.es_tutor && <PostForm onCreated={reload} />}
        {posts.length
          ? posts.map((p) => <PostCard key={p.id} post={p} user={user} onDelete={remove} onBook={book} />)
          : <p className="empty">No hay publicaciones.</p>}
      </section>
      {user?.es_tutor ? <AgendaPanel /> : <SearchPanel q={q} setQ={setQ} />}
    </main>
  );
};

export default Home;
