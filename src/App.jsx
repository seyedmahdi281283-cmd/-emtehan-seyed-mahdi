import { useState, useEffect } from "react";
import Header from "./components/Header";
import CharacterList from "./components/CharacterList";
import Receipt from "./components/Receipt";
import ReceiptEditModal from "./components/ReceiptEditModal";
import AddInvoiceModal from "./components/AddInvoiceModal";
import "./styles/app.css";

const App = () => {
  const [invoices, setInvoices] = useState([]);
  const [search, setSearch] = useState(""); // <-- state سرچ
  const [selectedInvoice, setSelectedInvoice] = useState(null);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  useEffect(() => {
    fetch("http://localhost:3001/invoices")
      .then(res => res.json())
      .then(data => setInvoices(data));
  }, []);

  const updateInvoice = (updatedInvoice) => {
    setInvoices(prev =>
      prev.map(inv => inv.id === updatedInvoice.id ? updatedInvoice : inv)
    );
    setSelectedInvoice(updatedInvoice);
    setIsEditModalOpen(false);
  };

  const addInvoice = (newInvoice) => {
    const id = invoices.length ? Math.max(...invoices.map(i => i.id)) + 1 : 1;
    const invoiceWithId = { ...newInvoice, id };
    setInvoices(prev => [...prev, invoiceWithId]);
    setIsAddModalOpen(false);
  };

  // فیلتر لیست بسته به سرچ
  const filteredInvoices = search
    ? invoices.filter(inv => inv.invoiceNumber.includes(search))
    : invoices.slice(0, 3); // نمایش 3 تای اول اگر سرچ خالی بود

  return (
    <>
      <Header
        search={search}
        setSearch={setSearch}
        onAddInvoice={() => setIsAddModalOpen(true)}
      />

      <main className="main">
        <CharacterList
          invoices={filteredInvoices}
          selectedInvoice={selectedInvoice}
          setSelectedInvoice={setSelectedInvoice}
        />

        <Receipt
          invoice={selectedInvoice}
          onEdit={() => setIsEditModalOpen(true)}
        />

        {isEditModalOpen && selectedInvoice && (
          <ReceiptEditModal
            invoice={selectedInvoice}
            onClose={() => setIsEditModalOpen(false)}
            onSave={updateInvoice}
          />
        )}

        {isAddModalOpen && (
          <AddInvoiceModal
            onClose={() => setIsAddModalOpen(false)}
            onSave={addInvoice}
          />
        )}
      </main>
    </>
  );
};

export default App;
