"use client";

import { useState } from "react";
import { useCart } from "@/components/cart-provider";

export function AddToCartButton({
  serviceId,
  className = "button button-outline",
}: {
  serviceId: string;
  className?: string;
}) {
  const { addService } = useCart();
  const [wasAdded, setWasAdded] = useState(false);

  function handleAdd() {
    addService(serviceId);
    setWasAdded(true);
  }

  return (
    <button
      aria-label={wasAdded ? "Added to cart" : "Add to cart"}
      className={className}
      onClick={handleAdd}
      type="button"
    >
      {wasAdded ? "Added to cart" : "Add to cart"}
      <span aria-hidden="true">{wasAdded ? "✓" : "+"}</span>
    </button>
  );
}
