
import { useState } from "react";
import {
  ArrowUpRight,
  Check,
  Flame,
  Loader2,
  Plus,
  RotateCcw,
  Leaf,
  Droplets
} from "lucide-react";
import { Link } from "react-router-dom";
import foodFallbackImg from "../assets/food-fallback.jpg";

export default function FoodCard({ food, onAdd }) {
  const [status, setStatus] = useState("idle");
  const [flipped, setFlipped] = useState(false);

  const image = food?.image || foodFallbackImg;
  const isNonVeg = food?.foodType === "Non-Vegetarian";

  const handleQuickAdd = async () => {
    if (!onAdd || status === "adding") return;

    setStatus("adding");

    try {
      await onAdd(food);
      setStatus("added");

      window.setTimeout(() => {
        setStatus("idle");
      }, 1800);
    } catch {
      setStatus("idle");
    }
  };

  return (
    <article className={`food-card ${flipped ? "flipped" : ""}`}>
      <div className="food-card-inner">

        {/* FRONT SIDE */}

        <div className="food-card-face food-card-front">

          <div className="food-flip-image">
            <img
              src={image}
              alt={food.name}
              loading="lazy"
              onError={(e) => {
                e.currentTarget.onerror = null;
                e.currentTarget.src = foodFallbackImg;
              }}
            />

            <div className="food-image-scrim" />

            <span className="food-category">
              {food.category || "Everyday"}
            </span>

            <span className="food-cal-badge">
              <Flame size={14} />
              {food.calories || 0} kcal
            </span>
          </div>

          <div className="food-flip-content">

            <div className="food-card-title">
              <h3>{food.name}</h3>

              <span className={`diet-pill ${isNonVeg ? "diet-nonveg" : "diet-veg"}`}>
                <i />
                {isNonVeg ? "Non-Veg" : "Veg"}
              </span>
            </div>

            <p className="food-serving-meta">
              Serving size: {food.servingSize || 100} {food.servingUnit || "g"}
            </p>

            <div className="food-front-macros">
              <div>
                <span>Protein</span>
                <strong>{food.protein || 0}g</strong>
              </div>

              <div>
                <span>Carbs</span>
                <strong>{food.carbs || 0}g</strong>
              </div>

              <div>
                <span>Fats</span>
                <strong>{food.fats || 0}g</strong>
              </div>
            </div>

            <button
              type="button"
              className="food-flip-button"
              onClick={() => setFlipped(true)}
            >
              View nutrition details
              <ArrowUpRight size={16} />
            </button>

          </div>
        </div>

        {/* BACK SIDE */}

        <div className="food-card-face food-card-back">

          <div className="food-back-heading">
            <div>
              <span className="eyebrow">NUTRITION FACTS</span>
              <h3>{food.name}</h3>
            </div>

            <button
              type="button"
              className="food-back-close"
              onClick={() => setFlipped(false)}
              aria-label="Flip card back"
            >
              <RotateCcw size={18} />
            </button>
          </div>

          <div className="food-back-calories">
            <Flame size={23} />
            <div>
              <strong>{food.calories || 0} kcal</strong>
              <span>Calories per serving</span>
            </div>
          </div>

          <div className="food-nutrition-list">

            <div>
              <span>Protein</span>
              <strong>{food.protein || 0} g</strong>
            </div>

            <div>
              <span>Carbohydrates</span>
              <strong>{food.carbs || 0} g</strong>
            </div>

            <div>
              <span>Fat</span>
              <strong>{food.fats || 0} g</strong>
            </div>

            <div>
              <span>Fiber</span>
              <strong>{food.fiber || 0} g</strong>
            </div>

            <div>
              <span>Sugar</span>
              <strong>{food.sugar || 0} g</strong>
            </div>

            <div>
              <span>Sodium</span>
              <strong>{food.sodium || 0} mg</strong>
            </div>

          </div>

          <div className="food-back-actions">

            {onAdd && (
              <button
                type="button"
                className="food-add-button"
                onClick={handleQuickAdd}
                disabled={status === "adding"}
              >
                {status === "adding" && (
                  <>
                    <Loader2 size={16} className="spin-icon" />
                    Adding...
                  </>
                )}

                {status === "added" && (
                  <>
                    <Check size={16} />
                    Added to today's track
                  </>
                )}

                {status === "idle" && (
                  <>
                    <Plus size={16} />
                    Add to today's track
                  </>
                )}
              </button>
            )}

            <Link
              to={food?._id ? `/foods/${food._id}` : "/foods"}
              className="food-details-link"
            >
              Full food details
              <ArrowUpRight size={15} />
            </Link>

          </div>

        </div>
      </div>
    </article>
  );
}
