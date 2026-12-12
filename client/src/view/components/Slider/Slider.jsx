import React from 'react'
import {Swiper, SwiperSlide} from 'swiper/react'
import {Autoplay} from 'swiper/modules'
import 'swiper/css'
import ImageOne from '../../../resources/image/19586img1.jpg'
import ImageTwo from '../../../resources/image/toyota-sedan-front1.jpg'
import ImageThree from '../../../resources/image/monjaro-tmbold-550x300.jpg'
import ImageFour from '../../../resources/image/gac-trumpchi-m8-09-1024x597.jpg'
import './Slider.scss'

const slides = [
  {image: ImageOne, alt: 'Автомобиль'},
  {image: ImageTwo, alt: 'Седан Toyota'},
  {image: ImageThree, alt: 'Geely Monjaro'},
  {image: ImageFour, alt: 'GAC Trumpchi M8'},
]

const Slider = () => {
  return (
    <Swiper
        className='slider'
        modules={[Autoplay]}
        autoplay={{delay: 5000, disableOnInteraction: false}}
        loop
        spaceBetween={12}
        slidesPerView={1.1}>
        {slides.map(({image, alt}) => (
            <SwiperSlide className='slider-slide' key={image}>
                <img src={image} alt={alt}/>
            </SwiperSlide>
        ))}
    </Swiper>
  )
}

export default Slider
