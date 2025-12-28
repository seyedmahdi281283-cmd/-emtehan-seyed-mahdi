import { useState } from "react";

const TAX_RATE = 0.12;

const AddInvoiceModal = ({ onClose, onSave }) => {
  const [invoice, setInvoice] = useState({
    invoiceNumber: "",
    buyer: "",
    seller: "",
    date: "",
    items: []
  });

  const updateItem = (index, field, value) => {
    const copy = [...invoice.items];
    copy[index][field] = field === "price" || field === "qty" ? Number(value) : value;
    setInvoice({ ...invoice, items: copy });
  };

  const addItem = () => {
    setInvoice({ ...invoice, items: [...invoice.items, { name: "", price: 0, qty: 1 }] });
  };

  const removeItem = (index) => {
    const copy = [...invoice.items];
    copy.splice(index, 1);
    setInvoice({ ...invoice, items: copy });
  };

  const subtotal = invoice.items.reduce((sum, i) => sum + i.price * i.qty, 0);
  const tax = subtotal * TAX_RATE;
  const total = subtotal + tax;

  return (
    <div className="modal-overlay">
      <div className="modal-card">
        <h2 className="modal-title">افزودن فاکتور جدید</h2>

        <div className="modal-meta">
          <label>شماره فاکتور</label>
          <input
            className="modal-input"
            value={invoice.invoiceNumber}
            onChange={e => setInvoice({ ...invoice, invoiceNumber: e.target.value })}
            placeholder="مثال: 1001"
          />

          <label>خریدار</label>
          <input
            className="modal-input"
            value={invoice.buyer}
            onChange={e => setInvoice({ ...invoice, buyer: e.target.value })}
            placeholder="نام خریدار"
          />

          <label>فروشنده</label>
          <input
            className="modal-input"
            value={invoice.seller}
            onChange={e => setInvoice({ ...invoice, seller: e.target.value })}
            placeholder="نام فروشنده"
          />

          <label>تاریخ</label>
          <input
            type="date"
            className="modal-input"
            value={invoice.date}
            onChange={e => setInvoice({ ...invoice, date: e.target.value })}
          />
        </div>

        <h3 className="modal-subtitle">اقلام</h3>

        {/* سرستون برای اقلام */}
        <div className="modal-items-header">
          <span className="header-name">نام کالا</span>
          <span className="header-price">قیمت</span>
          <span className="header-qty">تعداد</span>
          <span className="header-remove"></span>
        </div>

        <div className="modal-items-wrapper">
          {invoice.items.map((item, i) => (
            <div key={i} className="modal-item">
              <input
                className="modal-item-input name"
                placeholder="نام کالا"
                value={item.name}
                onChange={e => updateItem(i, "name", e.target.value)}
              />
              <input
                type="number"
                className="modal-item-input price"
                placeholder="قیمت"
                value={item.price}
                onChange={e => updateItem(i, "price", e.target.value)}
              />
              <input
                type="number"
                className="modal-item-input qty"
                min="1"
                placeholder="تعداد"
                value={item.qty}
                onChange={e => updateItem(i, "qty", e.target.value)}
              />
              <button className="modal-item-remove" onClick={() => removeItem(i)}>حذف</button>
            </div>
          ))}
        </div>

        <button className="modal-add-item" onClick={addItem}>+ افزودن کالا</button>

        <hr className="modal-divider" />

        <div className="modal-totals">
          <p>جمع کل: {subtotal.toLocaleString()}</p>
          <p>مالیات (۱۲٪): {tax.toLocaleString()}</p>
          <strong>مبلغ نهایی: {total.toLocaleString()}</strong>
        </div>

        <div className="modal-actions">
          <button className="modal-btn cancel" onClick={onClose}>انصراف</button>
          <button className="modal-btn save" onClick={() => onSave(invoice)}>ثبت فاکتور</button>
        </div>
      </div>
    </div>
  );
};

export default AddInvoiceModal;
