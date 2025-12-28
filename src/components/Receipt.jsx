const Receipt = ({ invoice, onEdit }) => {
  if (!invoice) return <section className="character-detail"><p>یک فاکتور انتخاب کنید</p></section>;

  const subtotal = invoice.items.reduce((sum, i) => sum + i.price * i.qty, 0);
  const tax = subtotal * 0.12;
  const total = subtotal + tax;

  return (
    <section className="character-detail">
      <div className="charcter-detail_info">
        <div className="character-detail_content">

          <h2>🧾 فاکتور #{invoice.invoiceNumber}</h2>
          <p>خریدار: {invoice.buyer}</p>
          <p>فروشنده: {invoice.seller}</p>
          <p>تاریخ: {invoice.date}</p>

          <hr />

          {invoice.items.map((item, i) => (
            <p key={i} style={{ display: "flex", justifyContent: "space-between" }}>
              <span>{i + 1}. {item.name}</span>
              <span>{item.qty} × {item.price.toLocaleString()}</span>
            </p>
          ))}

          <hr />

          <p>جمع کل: {subtotal.toLocaleString()}</p>
          <p>مالیات (۱۲٪): {tax.toLocaleString()}</p>
          <strong style={{ display: "flex", justifyContent: "space-between" }}>
            <span>مبلغ نهایی</span>
            <span>{total.toLocaleString()}</span>
          </strong>

          <button
            style={{ marginTop: "16px", padding: "8px 16px", cursor: "pointer" }}
            onClick={onEdit}
          >
            ویرایش فاکتور
          </button>

        </div>
      </div>
    </section>
  );
};

export default Receipt;
