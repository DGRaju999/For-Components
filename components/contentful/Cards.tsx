import React from "react";
import type { Cards as CardsModel } from "@/components/types/models";
import GenericCard from "./blocks/GenericCard";
import Feature from "./Feature";

interface CardsProps {
  fields: CardsModel["fields"];
  includes?: any;
}

const Cards: React.FC<CardsProps> = ({ fields, includes }) => {
  if (!fields?.cards?.length) return null;

  const { cards, type } = fields;

  if (type === "Features") {
    return (
      <div className="features-container">
        {cards.map((card) => {
          return (
            <Feature key={card?.sys?.id} card={card} includes={includes} />
          );
        })}
      </div>
    );
  }
  if (["Small Cards", "Cards"].includes(type || "") || !type) {
    return (
      <div className="cards-container my-2 p-4 mx-auto max-w-screen-2xl border border-gray-200">
        <div
          className={`grid grid-cols-${cards.length} sm:grid-cols-2 lg:grid-cols-${cards.length} gap-4`}
        >
          {cards.map((card) => {
            return (
              <GenericCard
                key={card?.sys?.id}
                card={card}
                fields={card?.fields}
                includes={includes}
              />
            );
          })}
        </div>
      </div>
    );
  }
  return null;
};

export default Cards;
