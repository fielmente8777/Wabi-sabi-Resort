"use client";
import { WeddingEventsProps } from "@/@types/types";
import React, { useRef } from "react";
import Weddingcard from "@/components/cards/weddingcard";

function WeddingEvents({ items }: WeddingEventsProps) {
  return (
    <section>
      <div className="max-w-7xl mx-auto px-6">
        <div className="md:mt-16 mt-6 flex flex-col gap-6">
          {items.map((item, index) => (
            <Weddingcard {...item} index={index} key={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default WeddingEvents;
