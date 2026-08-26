import "./Header.css";
import moon from "../assets/images/icon-moon.svg";
import sun from "../assets/images/icon-sun.svg";

export default function Header({ setDarkMode, darkMode }) {
  return (
    <header className="headerContainer">
      <div className="header-wrapper">
        <h1>T O D O</h1>
        <button
          className="theme-btn"
          aria-label="Theme toggle"
          onClick={() => setDarkMode((prevDarkMode) => !prevDarkMode)}
        >
          <img src={darkMode ? sun : moon} alt="Theme Icon" />
        </button>
      </div>
    </header>
  );
}
