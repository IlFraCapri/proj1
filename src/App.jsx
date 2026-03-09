
import "./App.css";
import MyNav from "./components/Navbar/MyNav.jsx";
import Welcome from "./components/Welcome/Welcome.jsx";
import AllTheBook from "./components/AllTheBook/AllTheBook.jsx";
import BookDetail from "./pages/BookDetail/BookDetail.jsx";
import NotFound from "./pages/NotFound.jsx";
import MyFooter from "./components/Footer/MyFooter.jsx";
import books from "./data/history.json";
import { useState, useContext } from "react";
import { BrowserRouter, Route, Routes } from "react-router";
import { ThemeProvider, ThemeContext } from "./context/ThemeContext.jsx";

function App() {
  const [filteredBooks, setFilteredBooks] = useState(books);

  return (
    <ThemeProvider>
      <MyNav setFilteredBooks={setFilteredBooks} themeToggle={<ThemeToggleButton />} />

      <BrowserRouter>
        <Routes>
          <Route
            path="/"
            element={
              <>
                <Welcome />
                <AllTheBook filteredBooks={filteredBooks} />
              </>
            }
          />

          <Route path="/:asin" element={<BookDetail />} />

          <Route path="/*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>

      <MyFooter />
    </ThemeProvider>
  );
}

function ThemeToggleButton() {
  const { theme, toggleTheme } = useContext(ThemeContext);

  return (
    <button
      className="theme-toggle-btn"
      onClick={toggleTheme}
      title={theme === "light" ? "Passa a tema scuro" : "Passa a tema chiaro"}
    >
      {theme === "light" ? "🌙" : "☀️"}
    </button>
  );
}

export default App;