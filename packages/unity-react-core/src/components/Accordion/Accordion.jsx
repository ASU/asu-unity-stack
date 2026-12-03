// @ts-nocheck
import PropTypes from "prop-types";
import React, { useId, useRef, useState, useEffect } from "react";

import { adjustShrinkingElementIfAboveViewport } from "@asu/shared";
import { accordionCardPropTypes } from "../../core/models/shared-prop-types";
import { AccordionCard } from "./AccordionCard/AccordionCard";

const defaultGAEvent = {
  event: "collapse",
  name: "onclick",
  type: "click",
  region: "main content",
};

/**
 * @typedef {import('../../core/types/shared-types').AccordionProps} AccordionProps
 */

/**
 * @typedef {import('../../../core/types/shared-types').AccordionCardItemProps} AccordionCardItemProps
 */

/**
 * @param {AccordionProps} props
 * @returns {JSX.Element}
 */
const Accordion = ({ cards, openedCard }) => {
  const [currentOpenCard, setCurrentOpenCard] = useState(openedCard);
  const parentId = `accordion-${useId()}`;
  const cardsRef = useRef(/** @type { HTMLDivElement[]} */ []);

  useEffect(() => {
    // reset what cards are opened if the cards data changes
    setCurrentOpenCard(openedCard);
  }, [cards]);

  const toggleCard = (event, card) => {
    event.preventDefault();
    if (currentOpenCard !== card) {
      const closingCard = cardsRef.current[currentOpenCard - 1];
      const closingCardBody = closingCard?.lastElementChild;
      adjustShrinkingElementIfAboveViewport(closingCardBody);
      setCurrentOpenCard(card);
    } else {
      setCurrentOpenCard(null);
    }
  };

  return (
    <div className="accordion" id={parentId}>
      {cards?.map(
        (card, key) =>
          card.content.body &&
          card.content.header && (
            <AccordionCard
              ref={element => {
                cardsRef.current[key] = element;
              }}
              key={key + 1}
              id={key + 1}
              parentId={parentId}
              item={card}
              openCard={currentOpenCard}
              onClick={toggleCard}
              gaData={defaultGAEvent}
            />
          )
      )}
    </div>
  );
};

Accordion.propTypes = {
  /**
   * Cards to show in the accordion component
   */
  cards: PropTypes.arrayOf(accordionCardPropTypes).isRequired,
  /**
   * Opened card based on rendered card position
   */
  openedCard: PropTypes.number,
};

export { Accordion };
