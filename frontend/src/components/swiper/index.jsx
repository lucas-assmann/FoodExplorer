import { useState } from "react";
import { A11y, Navigation } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";

import "swiper/css";

import { Content, Arrow } from "./styles";
import { DishCard } from "../dishCard";

// Carrossel de uma categoria: 1 card no celular, 2 no tablet e 3 no desktop,
// com as setas fora da área dos cards.
export function DishSlider({ dishes }) {
  // Os botões ficam em estado (callback ref): o Swiper só liga a navegação
  // depois que os elementos existem no DOM.
  const [prevEl, setPrevEl] = useState(null);
  const [nextEl, setNextEl] = useState(null);

  return (
    <Content>
      <Arrow ref={setPrevEl} type="button" aria-label="Pratos anteriores">
        <FiChevronLeft />
      </Arrow>

      <Swiper
        modules={[Navigation, A11y]}
        slidesPerView={1}
        spaceBetween={16}
        breakpoints={{
          768: { slidesPerView: 2, spaceBetween: 20 },
          1024: { slidesPerView: 3, spaceBetween: 24 },
        }}
        navigation={prevEl && nextEl ? { prevEl, nextEl } : false}
        a11y={{
          prevSlideMessage: "Pratos anteriores",
          nextSlideMessage: "Próximos pratos",
          slideLabelMessage: "{{index}} de {{slidesLength}}",
        }}
      >
        {dishes.map(dish => (
          <SwiperSlide key={dish.id}>
            <DishCard dish={dish} />
          </SwiperSlide>
        ))}
      </Swiper>

      <Arrow ref={setNextEl} type="button" aria-label="Próximos pratos">
        <FiChevronRight />
      </Arrow>
    </Content>
  );
}
