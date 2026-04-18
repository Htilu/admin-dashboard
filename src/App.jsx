import { useMemo, useState } from "react";
import "./index.css";

const initialProducts = [
  {
    id: 1,
    name: "Milk",
    category: "Dairy",
    price: 45,
    location: "Aisle 1",
    rating: 4.5,
    status: "Active",
  },
  {
    id: 2,
    name: "Rice",
    category: "Food",
    price: 80,
    location: "Aisle 3",
    rating: 4.2,
    status: "Active",
  },
  {
    id: 3,
    name: "Shampoo",
    category: "Personal Care",
    price: 120,
    location: "Aisle 5",
    rating: 4.7,
    status: "Active",
  },
  {
    id: 4,
    name: "Headphones",
    category: "Electronics",
    price: 850,
    location: "Aisle 8",
    rating: 4.1,
    status: "Pending",
  },
];

const initialEmployees = [
  {
    id: 1,
    name: "Ahmed Mohamed",
    email: "ahmed@smartmarket.com",
    role: "Employee",
    status: "Active",
  },
  {
    id: 2,
    name: "Sara Ali",
    email: "sara@smartmarket.com",
    role: "Manager",
    status: "Active",
  },
  {
    id: 3,
    name: "Mostafa Hassan",
    email: "mostafa@smartmarket.com",
    role: "Employee",
    status: "Inactive",
  },
];

const initialRatings = [
  {
    id: 1,
    product: "Milk",
    customer: "Omar",
    rating: 5,
    comment: "Very good product",
    date: "2026-04-18",
  },
  {
    id: 2,
    product: "Rice",
    customer: "Mona",
    rating: 4,
    comment: "Good price",
    date: "2026-04-17",
  },
  {
    id: 3,
    product: "Headphones",
    customer: "Youssef",
    rating: 3,
    comment: "Average quality",
    date: "2026-04-16",
  },
];

const heatmapData = [
  {
    id: 1,
    location: "Cashier Area",
    visits: 180,
    intensity: "High",
    top: "22%",
    left: "16%",
  },
  {
    id: 2,
    location: "Electronics Section",
    visits: 130,
    intensity: "High",
    top: "68%",
    left: "72%",
  },
  {
    id: 3,
    location: "Food Section",
    visits: 95,
    intensity: "Medium",
    top: "55%",
    left: "38%",
  },
  {
    id: 4,
    location: "Entrance Gate",
    visits: 70,
    intensity: "Medium",
    top: "82%",
    left: "12%",
  },
  {
    id: 5,
    location: "Cleaning Products Section",
    visits: 40,
    intensity: "Low",
    top: "30%",
    left: "76%",
  },
];

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [activePage, setActivePage] = useState("dashboard");

  const [products, setProducts] = useState(initialProducts);
  const [employees, setEmployees] = useState(initialEmployees);
  const [ratings, setRatings] = useState(initialRatings);

  const [productSearch, setProductSearch] = useState("");
  const [productStatus, setProductStatus] = useState("All");
  const [employeeSearch, setEmployeeSearch] = useState("");
  const [ratingSearch, setRatingSearch] = useState("");

  const [showAddProduct, setShowAddProduct] = useState(false);
  const [newProduct, setNewProduct] = useState({
    name: "",
    category: "",
    price: "",
    location: "",
    rating: "",
    status: "Active",
  });

  const totalProducts = products.length;
  const totalEmployees = employees.length;
  const totalRatings = ratings.length;

  const averageRating =
    ratings.length > 0
      ? ratings.reduce((sum, item) => sum + item.rating, 0) / ratings.length
      : 0;

  const activeProducts = products.filter((p) => p.status === "Active").length;
  const pendingProducts = products.filter((p) => p.status === "Pending").length;

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchSearch =
        product.name.toLowerCase().includes(productSearch.toLowerCase()) ||
        product.category.toLowerCase().includes(productSearch.toLowerCase()) ||
        product.location.toLowerCase().includes(productSearch.toLowerCase());

      const matchStatus =
        productStatus === "All" || product.status === productStatus;

      return matchSearch && matchStatus;
    });
  }, [products, productSearch, productStatus]);

  const filteredEmployees = useMemo(() => {
    return employees.filter((employee) => {
      return (
        employee.name.toLowerCase().includes(employeeSearch.toLowerCase()) ||
        employee.email.toLowerCase().includes(employeeSearch.toLowerCase()) ||
        employee.role.toLowerCase().includes(employeeSearch.toLowerCase())
      );
    });
  }, [employees, employeeSearch]);

  const filteredRatings = useMemo(() => {
    return ratings.filter((rating) => {
      return (
        rating.product.toLowerCase().includes(ratingSearch.toLowerCase()) ||
        rating.customer.toLowerCase().includes(ratingSearch.toLowerCase()) ||
        rating.comment.toLowerCase().includes(ratingSearch.toLowerCase())
      );
    });
  }, [ratings, ratingSearch]);

  const deleteProduct = (id) => {
    setProducts(products.filter((product) => product.id !== id));
  };

  const deleteEmployee = (id) => {
    setEmployees(employees.filter((employee) => employee.id !== id));
  };

  const hideRating = (id) => {
    setRatings(ratings.filter((rating) => rating.id !== id));
  };

  const toggleProductStatus = (id) => {
    setProducts(
      products.map((product) =>
        product.id === id
          ? {
              ...product,
              status: product.status === "Active" ? "Pending" : "Active",
            }
          : product
      )
    );
  };

  const addProduct = (e) => {
    e.preventDefault();

    if (
      !newProduct.name ||
      !newProduct.category ||
      !newProduct.price ||
      !newProduct.location
    ) {
      alert("Please fill all required fields");
      return;
    }

    const productToAdd = {
      id: Date.now(),
      name: newProduct.name,
      category: newProduct.category,
      price: Number(newProduct.price),
      location: newProduct.location,
      rating: Number(newProduct.rating) || 0,
      status: newProduct.status,
    };

    setProducts([productToAdd, ...products]);
    setNewProduct({
      name: "",
      category: "",
      price: "",
      location: "",
      rating: "",
      status: "Active",
    });
    setShowAddProduct(false);
  };

  if (!isLoggedIn) {
    return <LoginScreen onLogin={() => setIsLoggedIn(true)} />;
  }

  return (
    <div className="app">
      <aside className="sidebar">
        <h2>Smart Market</h2>
        <p>Admin Panel</p>

        <button
          className={activePage === "dashboard" ? "active" : ""}
          onClick={() => setActivePage("dashboard")}
        >
          Dashboard
        </button>

        <button
          className={activePage === "products" ? "active" : ""}
          onClick={() => setActivePage("products")}
        >
          Products
        </button>

        <button
          className={activePage === "employees" ? "active" : ""}
          onClick={() => setActivePage("employees")}
        >
          Employees
        </button>

        <button
          className={activePage === "ratings" ? "active" : ""}
          onClick={() => setActivePage("ratings")}
        >
          Ratings
        </button>

        <button
          className={activePage === "heatmap" ? "active" : ""}
          onClick={() => setActivePage("heatmap")}
        >
          Heatmap
        </button>

        <button className="logout-btn" onClick={() => setIsLoggedIn(false)}>
          Logout
        </button>
      </aside>

      <main className="main">
        <header className="topbar">
          <div>
            <h1>Admin / Manager Dashboard</h1>
            <p>Graduation Project - Smart Market Navigation System</p>
          </div>

          <div className="admin-box">
            <span>👑</span>
            <div>
              <strong>Admin User</strong>
              <small>Manager</small>
            </div>
          </div>
        </header>

        {activePage === "dashboard" && (
          <Dashboard
            totalProducts={totalProducts}
            totalEmployees={totalEmployees}
            totalRatings={totalRatings}
            averageRating={averageRating}
            activeProducts={activeProducts}
            pendingProducts={pendingProducts}
            ratings={ratings}
          />
        )}

        {activePage === "products" && (
          <Products
            products={filteredProducts}
            productSearch={productSearch}
            setProductSearch={setProductSearch}
            productStatus={productStatus}
            setProductStatus={setProductStatus}
            showAddProduct={showAddProduct}
            setShowAddProduct={setShowAddProduct}
            newProduct={newProduct}
            setNewProduct={setNewProduct}
            addProduct={addProduct}
            deleteProduct={deleteProduct}
            toggleProductStatus={toggleProductStatus}
          />
        )}

        {activePage === "employees" && (
          <Employees
            employees={filteredEmployees}
            employeeSearch={employeeSearch}
            setEmployeeSearch={setEmployeeSearch}
            deleteEmployee={deleteEmployee}
          />
        )}

        {activePage === "ratings" && (
          <Ratings
            ratings={filteredRatings}
            ratingSearch={ratingSearch}
            setRatingSearch={setRatingSearch}
            hideRating={hideRating}
          />
        )}

        {activePage === "heatmap" && <Heatmap />}
      </main>
    </div>
  );
}

function LoginScreen({ onLogin }) {
  const [email, setEmail] = useState("admin@smartmarket.com");
  const [password, setPassword] = useState("123456");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email || !password) {
      alert("Please enter email and password");
      return;
    }

    onLogin();
  };

  return (
    <div className="login-page">
      <div className="login-card">
        <div className="login-logo">🛒</div>
        <h1>Smart Market Admin</h1>
        <p>Manager Dashboard Login</p>

        <form onSubmit={handleSubmit}>
          <label>Email</label>
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="admin@smartmarket.com"
          />

          <label>Password</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="123456"
          />

          <button type="submit">Login</button>
        </form>

        <small>Demo credentials are already filled for presentation.</small>
      </div>
    </div>
  );
}

function Dashboard({
  totalProducts,
  totalEmployees,
  totalRatings,
  averageRating,
  activeProducts,
  pendingProducts,
  ratings,
}) {
  return (
    <section>
      <div className="cards">
        <StatCard title="Total Products" value={totalProducts} icon="📦" />
        <StatCard title="Employees" value={totalEmployees} icon="👨‍💼" />
        <StatCard title="Ratings" value={totalRatings} icon="⭐" />
        <StatCard
          title="Average Rating"
          value={averageRating.toFixed(1)}
          icon="📊"
        />
      </div>

      <div className="grid">
        <div className="panel">
          <h2>Visits by Location</h2>

          {heatmapData.map((item) => (
            <div className="bar-row" key={item.id}>
              <div className="bar-info">
                <span>{item.location}</span>
                <strong>{item.visits}</strong>
              </div>
              <div className="bar-bg">
                <div
                  className={`bar-fill ${item.intensity.toLowerCase()}-bar`}
                  style={{ width: `${Math.min(item.visits / 2, 100)}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>

        <div className="panel">
          <h2>System Status</h2>

          <div className="status-list">
            <StatusItem label="Products API" status="Ready" />
            <StatusItem label="Employees API" status="Ready" />
            <StatusItem label="Ratings API" status="Ready" />
            <StatusItem label="Heatmap API" status="Ready" />
            <StatusItem label="Navigation API" status="Pending Backend" />
          </div>

          <div className="mini-stats">
            <div>
              <strong>{activeProducts}</strong>
              <span>Active Products</span>
            </div>
            <div>
              <strong>{pendingProducts}</strong>
              <span>Pending Products</span>
            </div>
          </div>
        </div>
      </div>

      <div className="grid second-grid">
        <div className="panel">
          <h2>Latest Ratings</h2>

          {ratings.slice(0, 3).map((item) => (
            <div className="rating-card" key={item.id}>
              <strong>{item.product}</strong>
              <p>{item.comment}</p>
              <span>
                {item.customer} - {item.rating} ⭐
              </span>
            </div>
          ))}
        </div>

        <div className="panel">
          <h2>Recent Admin Activity</h2>

          <div className="timeline">
            <div>
              <strong>Product list reviewed</strong>
              <span>2 minutes ago</span>
            </div>
            <div>
              <strong>Heatmap traffic checked</strong>
              <span>10 minutes ago</span>
            </div>
            <div>
              <strong>Ratings moderation opened</strong>
              <span>20 minutes ago</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function StatCard({ title, value, icon }) {
  return (
    <div className="stat-card">
      <div>
        <p>{title}</p>
        <h2>{value}</h2>
      </div>
      <span>{icon}</span>
    </div>
  );
}

function StatusItem({ label, status }) {
  const isReady = status === "Ready";

  return (
    <div className="status-item">
      <span>{label}</span>
      <strong className={isReady ? "ok" : "warn"}>{status}</strong>
    </div>
  );
}

function Products({
  products,
  productSearch,
  setProductSearch,
  productStatus,
  setProductStatus,
  showAddProduct,
  setShowAddProduct,
  newProduct,
  setNewProduct,
  addProduct,
  deleteProduct,
  toggleProductStatus,
}) {
  return (
    <section className="panel">
      <div className="section-title">
        <h2>Products Management</h2>
        <button
          className="primary-btn"
          onClick={() => setShowAddProduct(!showAddProduct)}
        >
          {showAddProduct ? "Close Form" : "+ Add Product"}
        </button>
      </div>

      {showAddProduct && (
        <form className="add-form" onSubmit={addProduct}>
          <input
            placeholder="Product name"
            value={newProduct.name}
            onChange={(e) =>
              setNewProduct({ ...newProduct, name: e.target.value })
            }
          />

          <input
            placeholder="Category"
            value={newProduct.category}
            onChange={(e) =>
              setNewProduct({ ...newProduct, category: e.target.value })
            }
          />

          <input
            placeholder="Price"
            type="number"
            value={newProduct.price}
            onChange={(e) =>
              setNewProduct({ ...newProduct, price: e.target.value })
            }
          />

          <input
            placeholder="Location"
            value={newProduct.location}
            onChange={(e) =>
              setNewProduct({ ...newProduct, location: e.target.value })
            }
          />

          <input
            placeholder="Rating"
            type="number"
            step="0.1"
            value={newProduct.rating}
            onChange={(e) =>
              setNewProduct({ ...newProduct, rating: e.target.value })
            }
          />

          <select
            value={newProduct.status}
            onChange={(e) =>
              setNewProduct({ ...newProduct, status: e.target.value })
            }
          >
            <option>Active</option>
            <option>Pending</option>
          </select>

          <button className="primary-btn" type="submit">
            Save Product
          </button>
        </form>
      )}

      <div className="filters">
        <input
          placeholder="Search products by name, category, or location..."
          value={productSearch}
          onChange={(e) => setProductSearch(e.target.value)}
        />

        <select
          value={productStatus}
          onChange={(e) => setProductStatus(e.target.value)}
        >
          <option>All</option>
          <option>Active</option>
          <option>Pending</option>
        </select>
      </div>

      <table>
        <thead>
          <tr>
            <th>Product</th>
            <th>Category</th>
            <th>Price</th>
            <th>Location</th>
            <th>Rating</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {products.map((product) => (
            <tr key={product.id}>
              <td>{product.name}</td>
              <td>{product.category}</td>
              <td>{product.price} EGP</td>
              <td>{product.location}</td>
              <td>{product.rating} ⭐</td>
              <td>
                <span className={product.status === "Active" ? "ok" : "warn"}>
                  {product.status}
                </span>
              </td>
              <td>
                <button
                  className="small-btn"
                  onClick={() => toggleProductStatus(product.id)}
                >
                  Toggle
                </button>
                <button
                  className="danger-btn"
                  onClick={() => deleteProduct(product.id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {products.length === 0 && <p className="empty">No products found.</p>}
    </section>
  );
}

function Employees({
  employees,
  employeeSearch,
  setEmployeeSearch,
  deleteEmployee,
}) {
  return (
    <section className="panel">
      <div className="section-title">
        <h2>Employees Management</h2>
        <button className="primary-btn">+ Add Employee</button>
      </div>

      <div className="filters">
        <input
          placeholder="Search employees..."
          value={employeeSearch}
          onChange={(e) => setEmployeeSearch(e.target.value)}
        />
      </div>

      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Role</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {employees.map((employee) => (
            <tr key={employee.id}>
              <td>{employee.name}</td>
              <td>{employee.email}</td>
              <td>{employee.role}</td>
              <td>
                <span
                  className={employee.status === "Active" ? "ok" : "danger"}
                >
                  {employee.status}
                </span>
              </td>
              <td>
                <button className="small-btn">Edit</button>
                <button
                  className="danger-btn"
                  onClick={() => deleteEmployee(employee.id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {employees.length === 0 && <p className="empty">No employees found.</p>}
    </section>
  );
}

function Ratings({ ratings, ratingSearch, setRatingSearch, hideRating }) {
  return (
    <section className="panel">
      <h2>Ratings Review</h2>

      <div className="filters">
        <input
          placeholder="Search ratings by product, customer, or comment..."
          value={ratingSearch}
          onChange={(e) => setRatingSearch(e.target.value)}
        />
      </div>

      <table>
        <thead>
          <tr>
            <th>Product</th>
            <th>Customer</th>
            <th>Rating</th>
            <th>Comment</th>
            <th>Date</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {ratings.map((rating) => (
            <tr key={rating.id}>
              <td>{rating.product}</td>
              <td>{rating.customer}</td>
              <td>{rating.rating} ⭐</td>
              <td>{rating.comment}</td>
              <td>{rating.date}</td>
              <td>
                <button
                  className="danger-btn"
                  onClick={() => hideRating(rating.id)}
                >
                  Hide
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {ratings.length === 0 && <p className="empty">No ratings found.</p>}
    </section>
  );
}

function Heatmap() {
  return (
    <section className="panel">
      <h2>Heatmap System</h2>
      <p className="hint">
        This page shows the most visited locations inside the market based on
        customer search and navigation activity.
      </p>

      <div className="heatmap-grid">
        {heatmapData.map((item) => (
          <div
            key={item.id}
            className={`heat-card ${item.intensity.toLowerCase()}`}
          >
            <h3>{item.location}</h3>
            <p>{item.visits} visits</p>
            <span>{item.intensity} Traffic</span>
          </div>
        ))}
      </div>

      <div className="market-map">
        <div className="map-title">Market Floor Heatmap Preview</div>

        <div className="shelf shelf-1">Dairy</div>
        <div className="shelf shelf-2">Food</div>
        <div className="shelf shelf-3">Electronics</div>
        <div className="shelf shelf-4">Cleaning</div>
        <div className="shelf shelf-5">Personal Care</div>

        {heatmapData.map((item) => (
          <div
            key={item.id}
            className={`heat-dot ${item.intensity.toLowerCase()}-dot`}
            style={{ top: item.top, left: item.left }}
          >
            <span>{item.visits}</span>
            <small>{item.location}</small>
          </div>
        ))}
      </div>

      <div className="legend">
        <span>
          <b className="legend-red"></b> High Traffic
        </span>
        <span>
          <b className="legend-orange"></b> Medium Traffic
        </span>
        <span>
          <b className="legend-green"></b> Low Traffic
        </span>
      </div>
    </section>
  );
}

export default App;