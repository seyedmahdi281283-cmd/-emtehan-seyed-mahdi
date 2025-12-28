const Header = ({ search, setSearch, onAddInvoice }) => {
  return (
    <header className="header">
      <h1 className="header-logo">LOGO 😍</h1>

      <input
        type="text"
        className="header-search"
        placeholder="Search by invoice number..."
        value={search}
        onChange={e => setSearch(e.target.value)}
      />

      <button className="header-add-btn" onClick={onAddInvoice}>
        + افزودن فاکتور
      </button>

      <p className="header-counter">Found invoices</p>
    </header>
  );
};

export default Header;
