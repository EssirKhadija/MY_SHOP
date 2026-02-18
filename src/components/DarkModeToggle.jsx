function DarkModeToggle() {
  const toggleDark = () => {
    document.body.classList.toggle("dark");
  };

  return (
    <button className="btn btn-outline-dark btn-sm" onClick={toggleDark}>
      🌙
    </button>
  );
}

export default DarkModeToggle;
