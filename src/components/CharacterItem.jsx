const CharacterItem = ({ invoice, isSelected, onSelect }) => {
  return (
    <div
      className={`character ${isSelected ? "selected" : ""}`}
      onClick={onSelect}
      style={{
        display: "flex",
        alignItems: "center",
        cursor: "pointer",
        padding: "8px",
        borderRadius: "8px",
        background: isSelected ? "#16292bff" : "transparent",
        marginBottom: "6px"
      }}
    >
      <input
        type="checkbox"
        checked={isSelected}
        onChange={onSelect}
        style={{ marginRight: "8px" }}
      />
      <div>
        <h2 className="character-name">{invoice.buyer}</h2>
        <p className="character-status">#{invoice.invoiceNumber}</p>
      </div>
    </div>
  );
};

export default CharacterItem;
