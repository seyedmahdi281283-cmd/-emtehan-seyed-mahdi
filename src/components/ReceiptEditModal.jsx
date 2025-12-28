import { useState } from "react";

const TAX_RATE = 0.12;

const ReceiptEditModal = ({ invoice, onClose, onSave }) => {
  const [edited, setEdited] = useState({ ...invoice });

  const updateItem = (index, field, value) => {
    const copy = [...edited.items];
    copy[index][field] = field === "price" || field === "qty" ? Number(value) : value;
    setEdited({ ...edited, items: copy });
  };

  const addItem = () => {
    setEdited({ ...edited, items: [...edited.items, { name: "", price: 0, qty: 1 }] });
  };

  const removeItem = (index) => {
    const copy = [...edited.items];
    copy.splice(index, 1);
    setEdited({ ...edited, items: copy });
  };

  const subtotal = edited.items.reduce((sum, i) => sum + i.price * i.qty, 0);
  const tax = subtotal * TAX_RATE;
  const total = subtotal + tax;

  return (
    <div className="modal-overlay">
      <div className="modal-card">
        <h2 className="modal-title">ویرایش فاکتور #{edited.invoiceNumber}</h2>

        <div className="modal-meta">
          <label>خریدار</label>
          <input
            className="modal-input"
            value={edited.buyer}
            onChange={e => setEdited({ ...edited, buyer: e.target.value })}
          />

          <label>فروشنده</label>
          <input
            className="modal-input"
            value={edited.seller}
            onChange={e => setEdited({ ...edited, seller: e.target.value })}
          />

          <label>تاریخ</label>
          <input
            type="date"
            className="modal-input"
            value={edited.date}
            onChange={e => setEdited({ ...edited, date: e.target.value })}
          />
        </div>

        <h3 className="modal-subtitle">اقلام</h3>
        <div className="modal-items">
          {edited.items.map((item, i) => (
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
          <button className="modal-btn save" onClick={() => onSave(edited)}>ثبت تغییرات</button>
        </div>
      </div>
    </div>
  );
};

export default ReceiptEditModal;
