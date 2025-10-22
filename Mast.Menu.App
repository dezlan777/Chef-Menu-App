import { useState, ChangeEvent, FormEvent } from "react";
import "./App.css";

type Course = "Starters" | "Mains" | "Desserts";

interface MenuItem {
  name: string;
  description: string;
  course: Course;
  price: number;
}

const allowedCourses: Course[] = ["Starters", "Mains", "Desserts"];

export default function App() {
  const [menu, setMenu] = useState<MenuItem[]>([]);
  const [dishName, setDishName] = useState("");
  const [description, setDescription] = useState("");
  const [course, setCourse] = useState<Course | "">("");
  const [price, setPrice] = useState<number | "">("");
  const [formError, setFormError] = useState("");
  const [bulkText, setBulkText] = useState("");
  const [bulkError, setBulkError] = useState("");

  const validateItem = (item: Partial<MenuItem>): string | null => {
    if (!item.name?.trim()) return "Dish name is required.";
    if (!item.course || !allowedCourses.includes(item.course))
      return "Course must be Starters, Mains, or Desserts.";
    if (item.price === "" || item.price == null || isNaN(Number(item.price)))
      return "Price must be a valid number.";
    if (Number(item.price) < 0) return "Price must be positive or zero.";
    return null;
  };

  const handleAdd = (e: FormEvent) => {
    e.preventDefault();
    setFormError("");

    const newItem: MenuItem = {
      name: dishName.trim(),
      description: description.trim(),
      course: course as Course,
      price: Number(price),
    };

    const err = validateItem(newItem);
    if (err) return setFormError(err);

    setMenu((prev) => [...prev, newItem]);
    setDishName("");
    setDescription("");
    setCourse("");
    setPrice("");
  };

  const handleBulkAdd = () => {
    setBulkError("");
    if (!bulkText.trim()) {
      setBulkError("Bulk add box is empty.");
      return;
    }

    const lines = bulkText.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
    let added = 0;
    const errors: string[] = [];

    lines.forEach((line, idx) => {
      const parts = line.split("|").map((p) => p.trim());
      if (parts.length < 3) {
        errors.push(`Line ${idx + 1}: Not enough fields.`);
        return;
      }

      let name = parts[0];
      let desc = "";
      let course = "";
      let priceVal = "";

      if (parts.length === 3) {
        [name, course, priceVal] = parts;
      } else {
        [name, desc, course, priceVal] = parts;
      }

      const newItem = {
        name,
        description: desc,
        course: course as Course,
        price: Number(priceVal),
      };

      const err = validateItem(newItem);
      if (err) {
        errors.push(`Line ${idx + 1}: ${err}`);
        return;
      }

      setMenu((prev) => [...prev, newItem]);
      added++;
    });

    setBulkError(
      `Bulk add complete. Added ${added} item(s). ${
        errors.length ? "Errors: " + errors.join(" | ") : ""
      }`
    );
  };

  const clearMenu = () => {
    if (confirm("Clear all menu items?")) setMenu([]);
  };

  return (
    <div className="app">
      <header>
        <h1>Chef Menu — Part 2</h1>
        <p>Total items: <strong>{menu.length}</strong></p>
      </header>

      <form className="form" onSubmit={handleAdd}>
        <div>
          <label>Dish name*</label>
          <input
            type="text"
            value={dishName}
            onChange={(e) => setDishName(e.target.value)}
            placeholder="e.g. Grilled Chicken"
            required
          />
        </div>

        <div>
          <label>Select course*</label>
          <select
            value={course}
            onChange={(e) => setCourse(e.target.value as Course)}
            required
          >
            <option value="">-- Choose course --</option>
            {allowedCourses.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </div>

        <div>
          <label>Description</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Short description (optional)"
          />
        </div>

        <div>
          <label>Price (R)*</label>
          <input
            type="number"
            value={price}
            onChange={(e) => setPrice(e.target.valueAsNumber)}
            placeholder="e.g. 125.00"
            required
          />
        </div>

        <button type="submit">Add Item</button>
        {formError && <p className="error">{formError}</p>}
      </form>

      <section className="bulk">
        <label>Bulk add (Dish | Description | Course | Price)</label>
        <textarea
          value={bulkText}
          onChange={(e) => setBulkText(e.target.value)}
          placeholder="Example:\nCaesar Salad | Romaine, croutons | Starters | 45.00"
        />
        <button onClick={handleBulkAdd}>Bulk Add</button>
        <button onClick={clearMenu} className="secondary">
          Clear Menu
        </button>
        {bulkError && <p className="error">{bulkError}</p>}
      </section>

      <section className="menu">
        <h2>Menu Items</h2>
        {menu.length === 0 && <p>No items yet.</p>}
        <ul>
          {menu.map((item, i) => (
            <li key={i}>
              <strong>
                {item.name} ({item.course})
              </strong>{" "}
              - R{item.price.toFixed(2)}
              <br />
              <small>{item.description}</small>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
