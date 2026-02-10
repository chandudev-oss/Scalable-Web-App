import { useState, useEffect, useMemo } from 'react';
import { getTasks, createTask, updateTask, deleteTask } from '../services/api';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import Modal from '../components/ui/Modal';
import Loader from '../components/ui/Loader';
import Badge from '../components/ui/Badge';
import { Search, Plus, Pencil, Trash2, Check } from 'lucide-react';
import { clsx } from 'clsx';

const STATUSES = [
  { value: 'all', label: 'All status' },
  { value: 'pending', label: 'Pending' },
  { value: 'completed', label: 'Completed' },
];

export default function Tasks() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all');
  const [addOpen, setAddOpen] = useState(false);
  const [delOpen, setDelOpen] = useState(false);
  const [delTask, setDelTask] = useState(null);
  const [editId, setEditId] = useState(null);
  const [editData, setEditData] = useState({ title: '', desc: '', status: 'pending' });
  const [formData, setFormData] = useState({ title: '', desc: '' });
  const [submitting, setSubmitting] = useState(false);

  const fetchTasks = async () => {
    try {
      const { data } = await getTasks();
      setTasks(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const filteredTasks = useMemo(() => {
    let list = tasks;
    if (search.trim()) {
      const q = search.trim().toLowerCase();
      list = list.filter(t => t.title.toLowerCase().includes(q));
    }
    if (filter !== 'all') {
      list = list.filter(t => t.status === filter);
    }
    return list;
  }, [tasks, search, filter]);

  const handleAddTask = async (e) => {
    e.preventDefault();
    if (!formData.title.trim()) return;
    setSubmitting(true);
    try {
      await createTask({ title: formData.title.trim(), description: formData.desc.trim() });
      setFormData({ title: '', desc: '' });
      setAddOpen(false);
      fetchTasks();
    } catch (err) {
      console.error(err);
    } finally {
      setSubmitting(false);
    }
  };

  const startEdit = (task) => {
    setEditId(task._id);
    setEditData({ title: task.title, desc: task.description || '', status: task.status });
  };

  const cancelEdit = () => setEditId(null);

  const saveEdit = async () => {
    if (!editId || !editData.title.trim()) return;
    setSubmitting(true);
    try {
      await updateTask(editId, {
        title: editData.title.trim(),
        description: editData.desc,
        status: editData.status,
      });
      setEditId(null);
      fetchTasks();
    } catch (err) {
      console.error(err);
    } finally {
      setSubmitting(false);
    }
  };

  const openDeleteModal = (task) => {
    setDelTask(task);
    setDelOpen(true);
  };

  const confirmDelete = async () => {
    if (!delTask) return;
    setSubmitting(true);
    try {
      await deleteTask(delTask._id);
      setDelOpen(false);
      setDelTask(null);
      fetchTasks();
    } catch (err) {
      console.error(err);
    } finally {
      setSubmitting(false);
    }
  };

  const toggleStatus = async (task) => {
    if (editId === task._id) return;
    const newStatus = task.status === 'completed' ? 'pending' : 'completed';
    try {
      await updateTask(task._id, { status: newStatus });
      fetchTasks();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <h1 className="text-2xl lg:text-3xl font-bold text-text-primary">Tasks</h1>
        <Button variant="primary" onClick={() => setAddOpen(true)} className="gap-2">
          <Plus className="w-4 h-4" />
          Add task
        </Button>
      </div>

      <div className="flex flex-wrap gap-3 mb-6">
        <div className="relative flex-1 min-w-[200px]">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-text-muted" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by title..."
            className="w-full rounded-xl bg-card border border-white/10 pl-10 pr-4 py-2.5 text-text-primary placeholder:text-text-muted focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
          />
        </div>
        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="rounded-xl bg-card border border-white/10 px-4 py-2.5 text-text-primary focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
        >
          {STATUSES.map(s => <option key={s.value} value={s.value}>{s.label}</option>)}
        </select>
      </div>

      {loading ? (
        <div className="flex justify-center py-16">
          <Loader size="lg" />
        </div>
      ) : filteredTasks.length === 0 ? (
        <div className="glass-card p-12 text-center">
          <p className="text-text-muted">
            {tasks.length === 0 ? 'No tasks yet.' : 'No tasks match your filters.'}
          </p>
          {tasks.length === 0 && (
            <Button variant="primary" className="mt-4" onClick={() => setAddOpen(true)}>
              Add task
            </Button>
          )}
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {filteredTasks.map((task) => (
            <div
              key={task._id}
              className="glass-card p-5 hover:border-white/20 hover:shadow-glow transition-all duration-200"
            >
              {editId === task._id ? (
                <div className="space-y-3">
                  <Input
                    value={editData.title}
                    onChange={(e) => setEditData({...editData, title: e.target.value})}
                    placeholder="Title"
                  />
                  <textarea
                    value={editData.desc}
                    onChange={(e) => setEditData({...editData, desc: e.target.value})}
                    rows={2}
                    placeholder="Description"
                    className="w-full rounded-xl bg-card border border-white/10 px-4 py-2.5 text-text-primary placeholder:text-text-muted focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 resize-none"
                  />
                  <select
                    value={editData.status}
                    onChange={(e) => setEditData({...editData, status: e.target.value})}
                    className="w-full rounded-xl bg-card border border-white/10 px-4 py-2.5 text-text-primary"
                  >
                    <option value="pending">Pending</option>
                    <option value="completed">Completed</option>
                  </select>
                  <div className="flex gap-2">
                    <Button size="sm" variant="primary" onClick={saveEdit} disabled={submitting || !editData.title.trim()}>
                      <Check className="w-4 h-4" />
                      Save
                    </Button>
                    <Button size="sm" variant="secondary" onClick={cancelEdit}>
                      Cancel
                    </Button>
                  </div>
                </div>
              ) : (
                <>
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <button
                      type="button"
                      onClick={() => toggleStatus(task)}
                      className="text-left flex-1 min-w-0 group"
                    >
                      <span
                        className={clsx(
                          'font-medium block truncate',
                          task.status === 'completed' && 'line-through text-text-muted'
                        )}
                      >
                        {task.title}
                      </span>
                    </button>
                    <Badge variant={task.status === 'completed' ? 'completed' : 'pending'}>
                      {task.status}
                    </Badge>
                  </div>
                  {task.description && (
                    <p className="text-sm text-text-muted line-clamp-2 mb-3">{task.description}</p>
                  )}
                  <div className="flex gap-2">
                    <Button size="sm" variant="ghost" onClick={() => startEdit(task)} className="gap-1">
                      <Pencil className="w-3.5 h-3.5" />
                      Edit
                    </Button>
                    <Button size="sm" variant="ghost" onClick={() => openDeleteModal(task)} className="gap-1 text-error hover:text-error">
                      <Trash2 className="w-3.5 h-3.5" />
                      Delete
                    </Button>
                  </div>
                </>
              )}
            </div>
          ))}
        </div>
      )}

      <Modal open={addOpen} onClose={() => setAddOpen(false)} title="Add task">
        <form onSubmit={handleAddTask} className="space-y-4">
          <Input
            label="Title"
            value={formData.title}
            onChange={(e) => setFormData({...formData, title: e.target.value})}
            placeholder="Task title"
            required
          />
          <Input
            label="Description"
            value={formData.desc}
            onChange={(e) => setFormData({...formData, desc: e.target.value})}
            placeholder="Description"
          />
          <div className="flex gap-2 justify-end pt-2">
            <Button type="button" variant="secondary" onClick={() => setAddOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" variant="primary" loading={submitting} disabled={submitting || !formData.title.trim()}>
              Add task
            </Button>
          </div>
        </form>
      </Modal>

      <Modal open={delOpen} onClose={() => { setDelOpen(false); setDelTask(null); }} title="Delete task">
        <p className="text-text-muted mb-6">
          Delete &quot;{delTask?.title}&quot;? This cannot be undone.
        </p>
        <div className="flex gap-2 justify-end">
          <Button variant="secondary" onClick={() => { setDelOpen(false); setDelTask(null); }}>
            Cancel
          </Button>
          <Button variant="danger" onClick={confirmDelete} loading={submitting} disabled={submitting}>
            Delete
          </Button>
        </div>
      </Modal>
    </div>
  );
}
