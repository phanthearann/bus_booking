import { useEffect, useState } from "react";
import http from "../api/http";

// fields: { name, label, type, options: [[value, text]] }
export default function Crud({ title, url, fields }) {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState({});
  const [error, setError] = useState("");
  const load = () =>
    http(url)
      .then(setItems)
      .catch((e) => setError(e.message));
  useEffect(() => {
    load();
  }, [url]);

  async function run(action) {
    setError("");
    try {
      await action();
      setForm({});
      load();
    } catch (e) {
      setError(e.message);
    }
  }
  const save = (e) => {
    e.preventDefault();
    run(() =>
      http(
        form._id ? `${url}/${form._id}` : url,
        form._id ? "PUT" : "POST",
        form,
      ),
    );
  };
  const show = (f, v) =>
    f.options?.find(([id]) => id === (v?._id ?? v))?.[1] ??
    (f.type === "datetime-local" ? new Date(v).toLocaleString() : v);
  const edit = (item) =>
    setForm(
      Object.fromEntries(
        Object.entries(item).map(([k, v]) => {
          if (fields.find((f) => f.name === k)?.type === "datetime-local") {
            const d = new Date(v);
            return [
              k,
              new Date(d - d.getTimezoneOffset() * 60000)
                .toISOString()
                .slice(0, 16),
            ];
          }
          return [k, v?._id ?? v];
        }),
      ),
    );
  const visible = fields.filter((f) => f.type !== "password");

  return (
    <section>
      <h1>{title}</h1>
      <form onSubmit={save}>
        {fields.map((f) => {
          const props = {
            value: form[f.name] ?? "",
            required: f.type !== "password" || !form._id,
            onChange: (e) => setForm({ ...form, [f.name]: e.target.value }),
          };
          return (
            <label key={f.name}>
              {f.label}
              {f.options ? (
                <select {...props}>
                  <option value="">Choose</option>
                  {f.options.map(([v, t]) => (
                    <option key={v} value={v}>
                      {t}
                    </option>
                  ))}
                </select>
              ) : (
                <input type={f.type || "text"} {...props} />
              )}
            </label>
          );
        })}
        <button>{form._id ? "Save" : "Add"}</button>
      </form>
      {error && <p role="alert">{error}</p>}
      <div className="scroll">
        <table>
          <thead>
            <tr>
              {visible.map((f) => (
                <th key={f.name}>{f.label}</th>
              ))}
              <th />
            </tr>
          </thead>
          <tbody>
            {items.map((item) => (
              <tr key={item._id}>
                {visible.map((f) => (
                  <td key={f.name}>{show(f, item[f.name])}</td>
                ))}
                <td>
                  <button onClick={() => edit(item)}>Edit</button>{" "}
                  <button
                    onClick={() =>
                      confirm("Delete?") &&
                      run(() => http(`${url}/${item._id}`, "DELETE"))
                    }
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
