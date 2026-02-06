const RestoCards = ({ resData }) => {
  const { products, discountedTotal } = resData;
  const firstProduct = products?.[0];

  if (!firstProduct) return null;

  return (
    <div className="res-card" style={{ backgroundColor: "#f0f0f0" }}>
      <img
        alt={firstProduct.title}
        className="res-logo"
        src={firstProduct.thumbnail}
      />
      <h3>{firstProduct.title}</h3>
      <h4>Price: ${firstProduct.price}</h4>
      <h5>Discounted Total: ${discountedTotal}</h5>
      <h5>Quantity: {firstProduct.quantity}</h5>
    </div>
  );
};

export default RestoCards;