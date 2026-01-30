# Giải thích về Swiper và cách tích hợp vào Slide.tsx

## 1. Swiper là gì?

**Swiper** là một thư viện slider/carousel hiện đại, được thiết kế đặc biệt cho React. Nó tương tự như **Slick Carousel** (mà website gốc đang dùng), nhưng:

- ✅ **Tích hợp tốt với React**: Sử dụng hooks và components thay vì jQuery
- ✅ **TypeScript support**: Có type definitions đầy đủ
- ✅ **Responsive**: Tự động điều chỉnh số slides hiển thị theo màn hình
- ✅ **Touch-friendly**: Hỗ trợ swipe trên mobile
- ✅ **Customizable**: Dễ dàng tùy chỉnh navigation, pagination, animation

## 2. So sánh với HTML gốc (Slick Carousel)

### HTML gốc từ DevTools (Slick):
```html
<div class="slick-list draggable">
  <div class="slick-track" style="transform: translate3d(0px, 0px, 0px);">
    <div class="slick-slide slick-active">
      <div class="product_ugc-video">
        <video>...</video>
      </div>
    </div>
    <div class="slick-slide">...</div>
  </div>
</div>
```

### Với Swiper trong React:
```tsx
<Swiper>
  <SwiperSlide>
    <VideoCard />
  </SwiperSlide>
  <SwiperSlide>
    <VideoCard />
  </SwiperSlide>
</Swiper>
```

**Điểm khác biệt:**
- ❌ **KHÔNG cần** tự tạo `slick-list`, `slick-track` - Swiper tự động tạo
- ✅ Chỉ cần khai báo `<Swiper>` và `<SwiperSlide>` - đơn giản hơn nhiều
- ✅ Swiper tự động quản lý transform, animation, touch events

## 3. Cách Swiper hoạt động

### 3.1. Cấu trúc cơ bản:

```tsx
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";

<Swiper
  modules={[Navigation, Pagination]}  // Bật tính năng navigation & pagination
  spaceBetween={16}                    // Khoảng cách giữa các slides (16px)
  slidesPerView={1.2}                   // Hiển thị 1.2 slides (mobile)
  navigation={{                         // Tùy chỉnh nút prev/next
    nextEl: ".swiper-button-next-custom",
    prevEl: ".swiper-button-prev-custom",
  }}
  breakpoints={{                        // Responsive breakpoints
    480: { slidesPerView: 2 },
    768: { slidesPerView: 3 },
    1024: { slidesPerView: 4 },
  }}
>
  {videos.map((video) => (
    <SwiperSlide key={video.id}>
      <VideoCard video={video} />
    </SwiperSlide>
  ))}
</Swiper>
```

### 3.2. Các props quan trọng:

| Prop | Mô tả | Ví dụ |
|------|-------|-------|
| `modules` | Các module cần bật (Navigation, Pagination, Autoplay...) | `[Navigation, Pagination]` |
| `spaceBetween` | Khoảng cách giữa slides (px) | `16` |
| `slidesPerView` | Số slides hiển thị cùng lúc | `1.2` (mobile), `4` (desktop) |
| `navigation` | Cấu hình nút prev/next | `{ nextEl: ".btn-next", prevEl: ".btn-prev" }` |
| `pagination` | Cấu hình dots/progressbar | `{ el: ".pagination", type: "progressbar" }` |
| `breakpoints` | Responsive breakpoints | `{ 768: { slidesPerView: 3 } }` |

### 3.3. Quy trình hoạt động:

1. **Khởi tạo**: Swiper mount vào DOM và tạo wrapper (`swiper-wrapper`)
2. **Render slides**: Mỗi `<SwiperSlide>` được render thành một slide
3. **Tính toán layout**: Swiper tính toán width của mỗi slide dựa trên `slidesPerView`
4. **Transform**: Khi user click/swipe, Swiper dùng CSS `transform: translate3d()` để di chuyển
5. **Navigation**: Swiper tự động enable/disable nút prev/next khi ở đầu/cuối

## 4. Tích hợp vào Slide.tsx

### Bước 1: Import Swiper và modules

```tsx
import { Navigation, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
```

### Bước 2: Chuẩn bị data (từ HTML gốc)

Từ HTML bạn paste, tôi thấy có 10 videos. Tạo array:

```tsx
const testimonialVideos = [
  {
    id: 1,
    videoSrc: "https://cdn.shopify.com/videos/c/o/v/014b7db24d12443791bd22d345637ccc.mp4",
    poster: "//trysculptique.com/cdn/shop/files/Screenshot_2025-07-14_at_12.40.11.png?v=1752486039",
  },
  // ... thêm 9 videos còn lại
];
```

### Bước 3: Tạo VideoCard component

```tsx
function VideoCard({ video }: { video: typeof testimonialVideos[0] }) {
  return (
    <div className="group relative aspect-[9/16] w-full cursor-pointer overflow-hidden rounded-lg">
      <video
        playsInline
        poster={video.poster}
        className="h-full w-full object-cover"
      >
        <source src={video.videoSrc} type="video/mp4" />
      </video>
      {/* Play button overlay */}
      <div className="absolute inset-0 flex items-center justify-center">
        <img
          src="https://cdn.shopify.com/s/files/1/0917/5649/5191/files/mingcute_play-fill.png?v=1752485519"
          className="h-14 w-14"
          alt="Play"
        />
      </div>
    </div>
  );
}
```

### Bước 4: Thay thế phần carousel trong Slide.tsx

Thay thế phần `{/* carousel */}` bằng:

```tsx
<Swiper
  modules={[Navigation, Pagination]}
  spaceBetween={16}
  slidesPerView={1.2}
  navigation={{
    nextEl: ".swiper-button-next-custom",
    prevEl: ".swiper-button-prev-custom",
  }}
  breakpoints={{
    480: { slidesPerView: 2, spaceBetween: 16 },
    768: { slidesPerView: 3, spaceBetween: 16 },
    1024: { slidesPerView: 4, spaceBetween: 16 },
  }}
  className="!overflow-visible"
>
  {testimonialVideos.map((video) => (
    <SwiperSlide key={video.id}>
      <VideoCard video={video} />
    </SwiperSlide>
  ))}
</Swiper>
```

### Bước 5: Cập nhật nút navigation

Thay thế nút `slick-prev` và `slick-next` bằng:

```tsx
<button
  type="button"
  className="swiper-button-prev-custom absolute top-1/2 left-[-25px] flex h-[20px] w-[20px] -translate-y-1/2 transform cursor-pointer items-center justify-center border-0 bg-transparent p-0 leading-none text-[0] disabled:opacity-50"
  aria-label="Previous slide"
>
  <img
    className="h-full w-full"
    src="https://cdn.shopify.com/s/files/1/0917/5649/5191/files/iconamoon_arrow-up-2-thin_1.png?v=1752126281"
    alt="Previous"
  />
</button>

<button
  type="button"
  className="swiper-button-next-custom absolute top-1/2 right-[-25px] flex h-[20px] w-[20px] -translate-y-1/2 transform cursor-pointer items-center justify-center border-0 bg-transparent p-0 leading-none text-[0] disabled:opacity-50"
  aria-label="Next slide"
>
  <img
    className="h-full w-full"
    src="https://cdn.shopify.com/s/files/1/0917/5649/5191/files/iconamoon_arrow-up-2-thin.png?v=1752126281"
    alt="Next"
  />
</button>
```

## 5. Lưu ý quan trọng

1. **Không cần tự tạo DOM structure**: Swiper tự động tạo `swiper-wrapper`, `swiper-slide` classes
2. **Navigation buttons**: Phải có class đúng với `navigation.nextEl` và `navigation.prevEl`
3. **Responsive**: Dùng `breakpoints` để điều chỉnh số slides theo màn hình
4. **CSS imports**: Nhớ import CSS của Swiper để styling đúng

## 6. Kết quả

Sau khi tích hợp, bạn sẽ có:
- ✅ Carousel hoạt động giống website gốc
- ✅ Responsive trên mọi màn hình
- ✅ Touch/swipe support trên mobile
- ✅ Navigation buttons hoạt động đúng
- ✅ Code sạch, dễ maintain hơn so với tự implement
