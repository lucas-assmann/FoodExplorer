import { useState } from "react";
import { A11y, Navigation } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";

import "swiper/css";

import { Content, Arrow } from "./styles";
import { DishCard } from "../dishCard";

// Carrossel de uma categoria: 1 card no celular, 2 no tablet e 3 no desktop.
// Os cards ficam alinhados com o título. Em telas largas as setas ficam na
// margem, fora do conteúdo; nas menores, na linha do título, à direita.
export function DishSlider({ title, dishes }) {
  // Os botões ficam em estado (callback ref): o Swiper só liga a navegação
  // depois que os elementos existem no DOM.
  const [prevEl, setPrevEl] = useState(null);
  const [nextEl, setNextEl] = useState(null);

  return (
    <Content>
      <div className="head">
        <h2>{title}</h2>
        <div className="nav">
          <Arrow ref={setPrevEl} type="button" aria-label="Pratos anteriores">
            <FiChevronLeft />
          </Arrow>
          <Arrow ref={setNextEl} type="button" aria-label="Próximos pratos">
            <FiChevronRight />
          </Arrow>
        </div>
      </div>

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
    </Content>
  );
}
