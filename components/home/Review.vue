<template>
  <section id="sponsors" class="review w-full lg:py-20 py-10 relative bg-[#F8FAFA]">
    <div class="container">
      <div class="heading w-full lg:mb-10 mb-5 text-center">
        <h2 class="text-primary lg:text-3xl text-2xl font-bold mb-6">
          {{ $t(`review.title`) }}
        </h2>

        <p class="text-gray text-base font-normal">
          {{ $t(`review.description`) }}
        </p>
      </div>
    </div>

    <div class="w-full swiper" v-swiper:swiperBlog="options">
      <div class="swiper-wrapper relative lg:pt-10 pt-0 z-10">
        <div v-for="(item, i) in data" :key="i" class="w-full relative z-10 swiper-slide">
          <div class="review-box">
            <div class="rating-box">
              <div class="review-location">
                <img :src="item.img" loading="lazy" :alt="$t(`app.title`)" />

                <span class="name">
                  {{ $t(`review.PostedOn`) }}
                </span>

                <span class="data">
                  {{ item.social }}
                </span>
              </div>

              <p class="comment">
                {{ item.comment }}
              </p>
            </div>

            <div class="user-data">
              <img :src="item.avatar" loading="lazy" :alt="$t(`app.title`)" />

              <div class="data">
                <h3>{{ item.name }}</h3>

                <span class="time">
                  {{ item.time }}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="swiper-scrollbar"></div>
    </div>
  </section>
</template>

<script>
export default {
  name: 'Review',

  data() {
    return {
      data: [
        {
          img: `/img/rating/google.svg`,
          social: `google`,
          avatar: '/img/rating/user.png',
          name: 'Mohamed Rigal',
          time: 'من 5 أشهر',
          comment:
            'Lorem ipsum dolor sit amet consectetur. Nibh donec malesuada tellus blandit semper quam. Pulvinar vulputate tortor urna cras at. Pretium eros eu arcu auctor tincidunt. Porttitor lacus non eget suspendisse nullam erat morbi purus.',
        },
        {
          img: `/img/rating/google.svg`,
          social: `google`,
          avatar: '/img/rating/user.png',
          name: 'Mohamed Rigal',
          time: 'من 5 أشهر',
          comment:
            'Lorem ipsum dolor sit amet consectetur. Nibh donec malesuada tellus blandit semper quam. Pulvinar vulputate tortor urna cras at. Pretium eros eu arcu auctor tincidunt. Porttitor lacus non eget suspendisse nullam erat morbi purus.',
        },
        {
          img: `/img/rating/google.svg`,
          social: `google`,
          avatar: '/img/rating/user.png',
          name: 'Mohamed Rigal',
          time: 'من 5 أشهر',
          comment:
            'Lorem ipsum dolor sit amet consectetur. Nibh donec malesuada tellus blandit semper quam. Pulvinar vulputate tortor urna cras at. Pretium eros eu arcu auctor tincidunt. Porttitor lacus non eget suspendisse nullam erat morbi purus.',
        },
        {
          img: `/img/rating/google.svg`,
          social: `google`,
          avatar: '/img/rating/user.png',
          name: 'Mohamed Rigal',
          time: 'من 5 أشهر',
          comment:
            'Lorem ipsum dolor sit amet consectetur. Nibh donec malesuada tellus blandit semper quam. Pulvinar vulputate tortor urna cras at. Pretium eros eu arcu auctor tincidunt. Porttitor lacus non eget suspendisse nullam erat morbi purus.',
        },
        {
          img: `/img/rating/google.svg`,
          social: `google`,
          avatar: '/img/rating/user.png',
          name: 'Mohamed Rigal',
          time: 'من 5 أشهر',
          comment:
            'Lorem ipsum dolor sit amet consectetur. Nibh donec malesuada tellus blandit semper quam. Pulvinar vulputate tortor urna cras at. Pretium eros eu arcu auctor tincidunt. Porttitor lacus non eget suspendisse nullam erat morbi purus.',
        },
        {
          img: `/img/rating/google.svg`,
          social: `google`,
          avatar: '/img/rating/user.png',
          name: 'Mohamed Rigal',
          time: 'من 5 أشهر',
          comment:
            'Lorem ipsum dolor sit amet consectetur. Nibh donec malesuada tellus blandit semper quam. Pulvinar vulputate tortor urna cras at. Pretium eros eu arcu auctor tincidunt. Porttitor lacus non eget suspendisse nullam erat morbi purus.',
        },
        {
          img: `/img/rating/google.svg`,
          social: `google`,
          avatar: '/img/rating/user.png',
          name: 'Mohamed Rigal',
          time: 'من 5 أشهر',
          comment:
            'Lorem ipsum dolor sit amet consectetur. Nibh donec malesuada tellus blandit semper quam. Pulvinar vulputate tortor urna cras at. Pretium eros eu arcu auctor tincidunt. Porttitor lacus non eget suspendisse nullam erat morbi purus.',
        },
      ],
      options: {
        loop: true,
        autoplay: { delay: 3000 },
        keyboard: true,

        scrollbar: {
          el: '.swiper-scrollbar',
          hide: true,
        },
        slidesPerView: 3,
        breakpoints: {
          1024: {
            slidesPerView: 5.2,
            spaceBetween: 16,
          },
          768: {
            slidesPerView: 2.2,
            spaceBetween: 16,
          },
          640: {
            slidesPerView: 1.2,
            spaceBetween: 16,
          },
          320: {
            slidesPerView: 1.2,
            spaceBetween: 16,
          },
        },
      },
    };
  },
};
</script>

<style lang="scss">
.review {
  .swiper-wrapper {
    padding: 20px 0px 30px;
  }

  .review-box {
    width: 100%;
    position: relative;
    z-index: 9;
    transition: all 0.3s linear;

    .rating-box {
      width: 100%;
      padding: 20px;
      background-color: var(--light);
      border-radius: 20px 20px 0px 20px;
      position: relative;
      z-index: 9;

      &::after {
        content: '';
        position: absolute;
        width: 23px;
        height: 21px;
        background: url('/img/rating/rectangle.svg') center / contain no-repeat;
        bottom: -20px;
        right: 0;
        z-index: 1;
      }

      .review-location {
        display: flex;
        align-items: center;
        justify-content: flex-start;
        justify-items: center;
        gap: 10px;

        img {
          width: 24px;
          height: 24px;
          border-radius: 50%;
          object-fit: cover;
          object-position: center;
        }

        .name {
          color: var(--gray-color);
          font-size: 12px;
          font-weight: 500;
        }

        .data {
          font-size: 12px;
          font-weight: 700;
          color: var(--secondary-color);
        }
      }

      .comment {
        font-size: 14px;
        font-weight: 500;
        color: #5a5b5b;
        margin: 20px 0px;
      }

      .stars {
        display: flex;
        align-items: center;
        justify-content: flex-start;
        justify-items: center;
        gap: 5px;

        img {
          width: 16px;
          height: 16px;
          object-fit: contain;
        }
      }
    }

    .user-data {
      display: flex;
      align-items: center;
      justify-content: flex-start;
      justify-items: center;
      gap: 10px;
      padding-inline-start: 15px;
      margin-top: 15px;

      img {
        width: 40px;
        border: 1px solid var(--secondary);
        height: 40px;
        object-fit: cover;
        object-position: center;
        border-radius: 50%;
      }

      .data {
        h3 {
          font-size: 14px;
          font-weight: 700;
          color: var(--primary);
          margin-bottom: 3px;
        }

        .time {
          font-size: 12px;
          font-weight: 500;
          color: #868989;
        }
      }
    }

    &:hover {
      transform: translateY(-10px);

      h3 {
        color: var(--secondary) !important;
      }
    }
  }

  .swiper-scrollbar {
    width: 50%;
    left: 25%;
    opacity: 1 !important;
    background-color: #e8eaf0 !important;

    .swiper-scrollbar-drag {
      background-color: rgba($color: #000000, $alpha: 0.2) !important;
    }
  }
}

html[dir='ltr'] {
  .review {
    .rating-box {
      border-radius: 20px 20px 20px 0px;

      &::after {
        left: 0;
        right: unset;
        transform: scaleX(-1);
      }
    }
  }
}
</style>
