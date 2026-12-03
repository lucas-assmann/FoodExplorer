import { Navigation } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

import { Content } from './styles';
import { DishCard } from "../dishCard";

export function DishSlider({ dishes }) {
  return (
    <Content>
      <Swiper
        modules={[Navigation]}
        spaceBetween={20}
        slidesPerView={1}
        navigation
        pagination={{ clickable: true }}
        breakpoints={{
          640: { slidesPerView: 1 },
          1024: { slidesPerView: 3 },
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
