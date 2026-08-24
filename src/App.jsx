import { useEffect, useState } from "react";
import { Link, Navigate, Route, Routes, useLocation } from "react-router";
import {
  Navbar,
  Nav,
  Container,
  Row,
  Col,
  Card,
  Button,
  Form,
  Badge,
} from "react-bootstrap";

import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";

const products = [
  {
    id: 1,
    name: "Wireless Headphones",
    price: 2499,
    category: "Audio",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600",
  },
  {
    id: 2,
    name: "Smart Watch",
    price: 3499,
    category: "Wearables",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600",
  },
  {
    id: 3,
    name: "Gaming Mouse",
    price: 1299,
    category: "Gaming",
    image: "https://images.unsplash.com/photo-1527814050087-3793815479db?w=600",
  },
  {
    id: 4,
    name: "Bluetooth Speaker",
    price: 1999,
    category: "Audio",
    image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=600",
  },
  {
    id: 5,
    name: "Mechanical Keyboard",
    price: 2999,
    category: "Gaming",
    image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=600",
  },
  {
    id: 6,
    name: "Power Bank",
    price: 1499,
    category: "Accessories",
    image: "https://images.unsplash.com/photo-1609592806596-b43bada2f0dc?w=600",
  },
];

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

function SiteNavbar({ cartCount }) {
  return (
    <Navbar bg="dark" variant="dark" expand="lg" sticky="top">
      <Container>
        <Navbar.Brand as={Link} to="/" className="fw-bold fs-4">
          ⚡ TechStore
        </Navbar.Brand>

        <Navbar.Toggle />

        <Navbar.Collapse>
          <Nav className="ms-auto align-items-lg-center">
            <Nav.Link as={Link} to="/">Home</Nav.Link>
            <Nav.Link as={Link} to="/#products">Products</Nav.Link>
            <Nav.Link as={Link} to="/#about">About</Nav.Link>
            <Nav.Link as={Link} to="/#contact">Contact</Nav.Link>

            <Button as={Link} to="/cart" variant="primary" className="ms-lg-3">
              🛒 Cart{" "}
              <Badge bg="light" text="dark">
                {cartCount}
              </Badge>
            </Button>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

function HomePage({ search, setSearch, cart, addProduct, removeProduct }) {
  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      <section className="hero">
        <Container>
          <Row className="align-items-center">
            <Col lg={6}>
              <Badge bg="primary" className="mb-3">Latest Tech 2026</Badge>
              <h1>Upgrade Your <span>Tech Life.</span></h1>
              <p>
                Discover useful gadgets, smart accessories and gaming products
                at affordable prices.
              </p>
              <Button href="#products" size="lg">Shop Now →</Button>
            </Col>

            <Col lg={6} className="mt-4 mt-lg-0">
              <img
                src="https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=900"
                alt="Tech Gadgets"
                className="hero-img"
              />
            </Col>
          </Row>
        </Container>
      </section>

      <section className="features">
        <Container>
          <Row className="text-center g-4">
            <Col md={4}><h3>🚚</h3><h6>Fast Delivery</h6><p>Quick doorstep delivery</p></Col>
            <Col md={4}><h3>🔒</h3><h6>Secure Payment</h6><p>Safe online payments</p></Col>
            <Col md={4}><h3>↩️</h3><h6>Easy Returns</h6><p>Simple return process</p></Col>
          </Row>
        </Container>
      </section>

      <section className="products" id="products">
        <Container>
          <div className="text-center mb-4">
            <p className="text-primary fw-bold mb-1">OUR PRODUCTS</p>
            <h2 className="fw-bold">Popular Gadgets</h2>
            <p className="text-muted">Explore some of our most popular tech products.</p>
          </div>

          <Form className="search-box mx-auto mb-5">
            <Form.Control
              type="text"
              placeholder="Search gadgets..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </Form>

          <Row className="g-4">
            {filteredProducts.map((product) => (
              <Col md={6} lg={4} key={product.id}>
                <Card className="product-card h-100">
                  <Card.Img variant="top" src={product.image} alt={product.name} />
                  <Card.Body>
                    <small className="text-primary fw-semibold">{product.category}</small>
                    <Card.Title className="mt-2">{product.name}</Card.Title>
                    <div className="text-warning mb-3">★★★★★</div>

                    <div className="d-flex justify-content-between align-items-center">
                      <h5 className="mb-0">₹{product.price.toLocaleString()}</h5>
                      {cart[product.id] ? (
                        <div className="counter">
                          <Button variant="outline-dark" size="sm" onClick={() => removeProduct(product.id)}>−</Button>
                          <strong>{cart[product.id]}</strong>
                          <Button variant="dark" size="sm" onClick={() => addProduct(product.id)}>+</Button>
                        </div>
                      ) : (
                        <Button variant="dark" onClick={() => addProduct(product.id)}>Add +</Button>
                      )}
                    </div>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>

          {filteredProducts.length === 0 ? (
            <div className="text-center mt-5"><h5>No products found.</h5></div>
          ) : null}
        </Container>
      </section>

      <section id="about">
        <Container>
          <div className="offer">
            <div>
              <small>LIMITED OFFER</small>
              <h2>Get up to 20% off</h2>
              <p className="mb-0">Upgrade your setup with selected gadgets.</p>
            </div>
            <Button variant="light" href="#products">View Products</Button>
          </div>
        </Container>
      </section>
    </>
  );
}

function CartPage({ cart, addProduct, removeProduct, clearCart }) {
  const cartItems = products.filter((product) => cart[product.id]);
  const itemCount = cartItems.reduce((total, product) => total + cart[product.id], 0);
  const subtotal = cartItems.reduce(
    (total, product) => total + product.price * cart[product.id],
    0
  );

  return (
    <main className="cart-page">
      <Container>
        <p className="text-primary fw-bold mb-1">YOUR CART</p>
        <h1 className="fw-bold mb-4">Cart Summary</h1>

        {cartItems.length === 0 ? (
          <div className="empty-cart text-center">
            <div className="empty-cart-icon">🛒</div>
            <h3>Your cart is empty</h3>
            <p className="text-muted">Add a product to see it here.</p>
            <Button as={Link} to="/#products">Browse Products</Button>
          </div>
        ) : (
          <Row className="g-4">
            <Col lg={8}>
              <div className="cart-list">
                {cartItems.map((product) => (
                  <div className="cart-item" key={product.id}>
                    <img src={product.image} alt={product.name} />
                    <div className="cart-item-info">
                      <small className="text-primary fw-semibold">{product.category}</small>
                      <h5 className="mb-1">{product.name}</h5>
                      <strong>₹{product.price.toLocaleString()}</strong>
                    </div>
                    <div className="counter ms-auto">
                      <Button variant="outline-dark" size="sm" onClick={() => removeProduct(product.id)}>−</Button>
                      <strong>{cart[product.id]}</strong>
                      <Button variant="dark" size="sm" onClick={() => addProduct(product.id)}>+</Button>
                    </div>
                    <strong className="cart-line-total">
                      ₹{(product.price * cart[product.id]).toLocaleString()}
                    </strong>
                  </div>
                ))}
              </div>
            </Col>

            <Col lg={4}>
              <Card className="cart-summary-card">
                <Card.Body>
                  <h4 className="fw-bold mb-4">Order Summary</h4>
                  <div className="d-flex justify-content-between mb-3">
                    <span>Items</span><strong>{itemCount}</strong>
                  </div>
                  <div className="d-flex justify-content-between cart-total">
                    <span>Subtotal</span><strong>₹{subtotal.toLocaleString()}</strong>
                  </div>
                  <Button className="w-100 mt-4" disabled>Checkout coming soon</Button>
                  <Button as={Link} to="/#products" variant="outline-dark" className="w-100 mt-2">
                    Continue Shopping
                  </Button>
                  <Button variant="link" className="w-100 text-danger mt-2" onClick={clearCart}>
                    Clear Cart
                  </Button>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        )}
      </Container>
    </main>
  );
}

function SiteFooter() {
  return (
    <footer id="contact">
      <Container>
        <Row className="g-4">
          <Col md={5}>
            <h4>⚡ TechStore</h4>
            <p>Smart gadgets and useful accessories for everyday technology.</p>
          </Col>
          <Col md={3}>
            <h6>Quick Links</h6>
            <Link to="/">Home</Link>
            <Link to="/#products">Products</Link>
            <Link to="/#about">About</Link>
            <Link to="/#contact">Contact</Link>
          </Col>
          <Col md={4}>
            <h6>Contact</h6>
            <p>support@techstore.com</p>
            <p>Mumbai, India</p>
          </Col>
        </Row>
        <hr />
        <p className="text-center mb-0">
          Microproject made by <strong>Hormaz</strong> &amp; <strong>Deev</strong>
        </p>
      </Container>
    </footer>
  );
}

function App() {
  const [search, setSearch] = useState("");
  const [cart, setCart] = useState({});

  const addProduct = (id) => {
    setCart((currentCart) => ({
      ...currentCart,
      [id]: (currentCart[id] || 0) + 1,
    }));
  };

  const removeProduct = (id) => {
    setCart((currentCart) => {
      if (currentCart[id] > 1) {
        return { ...currentCart, [id]: currentCart[id] - 1 };
      }

      const nextCart = { ...currentCart };
      delete nextCart[id];
      return nextCart;
    });
  };

  const cartCount = Object.values(cart).reduce(
    (total, quantity) => total + quantity,
    0
  );

  return (
    <>
      <ScrollToTop />
      <SiteNavbar cartCount={cartCount} />
      <Routes>
        <Route
          path="/"
          element={
            <HomePage
              search={search}
              setSearch={setSearch}
              cart={cart}
              addProduct={addProduct}
              removeProduct={removeProduct}
            />
          }
        />
        <Route
          path="/cart"
          element={
            <CartPage
              cart={cart}
              addProduct={addProduct}
              removeProduct={removeProduct}
              clearCart={() => setCart({})}
            />
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <SiteFooter />
    </>
  );
}

export default App;
