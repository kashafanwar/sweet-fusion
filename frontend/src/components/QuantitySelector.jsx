const QuantitySelector = ({ quantity, onDecrease, onIncrease, size = "md" }) => {
  const buttonClasses =
    size === "sm"
      ? "px-2.5 py-1 text-sm font-semibold text-[#2B160F] transition-colors hover:bg-[#EAD8C3] disabled:opacity-40"
      : "px-3.5 py-2 text-base font-semibold text-[#2B160F] transition-colors hover:bg-[#EAD8C3] disabled:opacity-40";

  const valueClasses =
    size === "sm"
      ? "min-w-[28px] text-center text-xs font-semibold text-[#2B160F]"
      : "min-w-[36px] text-center text-sm font-semibold text-[#2B160F]";

  return (
    <div className="inline-flex items-center overflow-hidden rounded-lg border border-[#B87945]/50 bg-[#FFF4E5]">
      <button
        type="button"
        onClick={onDecrease}
        disabled={quantity <= 1}
        aria-label="Decrease quantity"
        className={buttonClasses}
      >
        -
      </button>
      <span className={valueClasses}>{quantity}</span>
      <button
        type="button"
        onClick={onIncrease}
        aria-label="Increase quantity"
        className={buttonClasses}
      >
        +
      </button>
    </div>
  );
};

export default QuantitySelector;
