<template>
  <button
    :class="`${width} lg:h-[48px] h-[40px] border border-primary bg-primary flex items-center content-center justify-center rounded-[60px] button-contain lg:gap-5 gap-2 relative z-10 overflow-hidden`"
    :disabled="isLoading || disabled"
    :type="type"
    v-bind="$attrs"
    v-on="$listeners"
  >
    <div
      v-if="img"
      class="icon lg:w-[40px] w-[30px] lg:h-[40px] h-[30px] flex justify-center items-center content-center bg-[#4C7B67] bg-opacity-70 overflow-hidden rounded-full absolute top-1 ltr:left-1 rtl:right-1"
    >
      <img
        :src="`${img}`"
        class="w-1/2 h-1/2 object-contain block"
        loading="lazy"
        :alt="$t(`app.title`)"
      />
    </div>

    <span v-if="isLoading" class="loader"></span>
    <span
      v-else
      class="text-light font-medium lg:text-base text-xs"
      :class="img ? 'ltr:pl-[15px] rtl:pr-[15px]' : ''"
    >
      {{ title }}
    </span>
  </button>
</template>

<script>
export default {
  props: {
    width: {
      typeof: String,
      required: true,
    },
    title: {
      typeof: String,
      required: true,
    },
    isLoading: {
      type: Boolean,
      default: false,
    },
    disabled: {
      type: Boolean,
      default: false,
    },
    type: {
      typeof: String,
      required: false,
    },
    img: {
      typeof: String,
      required: false,
    },
  },
};
</script>

<style lang="scss">
.button-contain {
  transition: all 0.3s linear;

  &.bubble-btn {
    &::after {
      content: '';
      position: absolute;
      width: 100%;
      height: 100%;
      background: url('/img/side-nav/background.svg') center / cover no-repeat;
      top: 0;
      left: 0;
      z-index: -1;
      transition: transform 0.4s linear, opacity 0.2s linear;
    }

    &:hover {
      &::after {
        transform: scale(4);
        opacity: 0;
      }
    }
  }

  &.small-img .icon {
    background-color: transparent !important;
  }

  &.opacity-bk {
    background-color: #e4edea;
    border-color: #e4edea;

    img {
      filter: var(--primary-filter) !important;
    }

    span {
      color: var(--primary);
    }

    &:hover {
      border-color: var(--primary);

      .icon {
        background-color: #e4edea;
      }

      img {
        animation: none !important;
      }
    }
  }

  &.red-bk {
    background-color: #fbeae4;
    border-color: #fbeae4;

    .icon {
      background-color: #e22900;
    }

    span {
      color: #e22900;
    }

    &:hover {
      border-color: #e22900;

      .icon {
        background-color: #e22900;
      }

      span {
        color: #e22900;
      }

      img {
        animation: none !important;
      }
    }
  }

  .loader {
    width: 20px;
    height: 20px;
    border: 2px solid var(--light);
    border-top-color: transparent;
    border-radius: 50%;
    animation: spin 0.6s linear infinite;
  }

  &.no-word {
    @media (max-width: 992px) {
      width: 40px !important;
      height: 40px !important;

      .icon {
        width: 100%;
        height: 100%;
        background: transparent;
        position: relative;
        top: unset;
        left: unset;
        right: unset;
        bottom: unset;
        border-radius: 50%;
      }

      span {
        display: none;
      }
    }
  }

  .icon img {
    filter: var(--light-filter);
  }

  &:hover {
    background: transparent;

    span {
      color: var(--primary);
    }

    .icon {
      background-color: var(--primary);

      img {
        animation: fadeInLeft 0.3s linear both;
      }
    }

    .loader {
      border: 2px solid var(--primary);
      border-top-color: transparent;
    }
  }
}

html[dir='rtl'] {
  .button-contain {
    .icon img {
      transform: scaleX(-1);
    }

    &:hover img {
      animation: fadeInLeftRTL 0.3s linear both !important;
    }
  }
}
@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}
</style>
