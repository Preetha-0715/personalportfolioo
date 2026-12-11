import { useEffect, useState } from "react";
import { checkHealth, createItem, deleteItem, fetchItems } from "../api/itemsApi";

export default function BackendItemsPanel() {
  const [items, setItems] = useState([]);
  const [status, setStatus] = useState("checking");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("Project");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    let active = true;
    async function load() {
      try {
        await checkHealth();
        const data = await fetchItems();
        if (active) {
          setItems(data);
          setStatus("connected");
        }
      } catch {
        if (active) setStatus("offline");
      }
    }
    load();
    return () => {
      active = false;
    };
  }, []);

  async function handleAdd(e) {
    e.preventDefault();
    if (!title.trim()) return;
    setSubmitting(true);
    setError("");
    try {
      const created = await createItem({ title, description, category });
      setItems((prev) => [created, ...prev]);
      setTitle("");
      setDescription("");
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  async function handleDelete(id) {
    setError("");
    try {
      await deleteItem(id);
      setItems((prev) => prev.filter((item) => item.id !== id));
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <section id="sqlite-items" className="mx-auto max-w-5xl px-6 py-12">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-xl font-semibold text-slate-900 dark:text-white">
              Portfolio Highlights (SQLite)
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Live items stored in your Express + SQLite backend.
            </p>
          </div>
          <span
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium ${
              status === "connected"
                ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300"
                : status === "offline"
                  ? "bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300"
                  : "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300"
            }`}
          >
            <span className="h-2 w-2 rounded-full bg-current" />
            {status === "connected"
              ? "Backend Connected"
              : status === "offline"
                ? "Backend Offline (start port 5000)"
                : "Checking Backend..."}
          </span>
        </div>

        <form onSubmit={handleAdd} className="mb-6 grid gap-3 sm:grid-cols-4">
          <input
            type="text"
            placeholder="Item title *"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
            className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
          />
          <input
            type="text"
            placeholder="Short description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none sm:col-span-2 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
          />
          <div className="flex gap-2">
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
            >
              <option value="Project">Project</option>
              <option value="Backend">Backend</option>
              <option value="Certification">Certification</option>
            </select>
            <button
              type="submit"
              disabled={submitting || status !== "connected"}
              className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-indigo-700 disabled:opacity-50"
            >
              {submitting ? "Adding..." : "Add"}
            </button>
          </div>
        </form>

        {error && (
          <p className="mb-4 text-sm text-rose-600 dark:text-rose-400">{error}</p>
        )}

        <ul className="space-y-2.5">
          {items.map((item) => (
            <li
              key={item.id}
              className="flex items-start justify-between gap-4 rounded-xl border border-slate-200 p-3.5 dark:border-slate-800"
            >
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-medium text-slate-900 dark:text-white">
                    {item.title}
                  </span>
                  <span className="rounded-md bg-slate-100 px-2 py-0.5 text-xs text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                    {item.category}
                  </span>
                </div>
                {item.description && (
                  <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                    {item.description}
                  </p>
                )}
              </div>
              <button
                type="button"
                onClick={() => handleDelete(item.id)}
                className="rounded-lg px-2.5 py-1 text-xs font-medium text-rose-600 transition hover:bg-rose-50 dark:text-rose-400 dark:hover:bg-rose-950/40"
              >
                Delete
              </button>
            </li>
          ))}
          {status === "connected" && items.length === 0 && (
            <li className="text-sm text-slate-500 dark:text-slate-400">
              No items yet. Add one above!
            </li>
          )}
        </ul>
      </div>
    </section>
  );
}
