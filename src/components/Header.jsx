function Header({ level, started }) {
  return (
    <>
      <h1>Simon Says Game</h1>

      <h2>
        {!started
          ? "Press Any Key to Start"
          : `Level ${level}`}
      </h2>
    </>
  );
}

export default Header;