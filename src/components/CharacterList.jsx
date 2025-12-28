import CharacterItem from "./CharacterItem";

const CharacterList = ({ invoices, selectedInvoice, setSelectedInvoice }) => {
  return (
    <section className="characters-list">
      {invoices.map((inv, index) => (
        <CharacterItem
          key={inv.id}
          invoice={inv}
          isSelected={selectedInvoice?.id === inv.id}
          onSelect={() => setSelectedInvoice(inv)}
        />
      ))}
    </section>
  );
};

export default CharacterList;
