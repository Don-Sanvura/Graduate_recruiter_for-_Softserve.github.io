function PizzaLoader({ label = "Loading" }) {
  return (
    <div className="pizza-loader" role="status" aria-label={label}>
      <span className="pizza-loader-wheel" aria-hidden="true">
        <span className="pizza-slice pizza-slice-blue" />
        <span className="pizza-slice pizza-slice-green" />
        <span className="pizza-slice pizza-slice-gold" />
        <span className="pizza-slice pizza-slice-red" />
      </span>
      <span className="pizza-loader-text">{label}</span>
    </div>
  );
}

export default PizzaLoader;
