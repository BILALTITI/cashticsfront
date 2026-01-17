<template>
  <div class="upload-container mb-5">
    <label for="fileUpload" class="upload-box">
      <img
        v-if="previewImage || preview"
        :src="previewImage || preview"
        class="preview"
        onerror="this.src='/img/user.png'"
      />
      <div
        v-else
        class="upload-placeholder flex items-center content-center justify-between flex-col text-center"
      >
        <svg
          width="48"
          height="48"
          viewBox="0 0 48 48"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M16.1601 18.3979C16.9011 14.7471 20.132 12 24 12C27.868 12 31.0988 14.7471 31.84 18.3979C32.0292 19.3301 32.8488 20 33.8 20H34C37.3138 20 40 22.6862 40 26C40 29.3138 37.3138 32 34 32H31C29.8954 32 29 32.8954 29 34C29 35.1046 29.8954 36 31 36H34C39.5228 36 44 31.5228 44 26C44 20.9342 40.2334 16.7483 35.348 16.0901C33.726 11.3825 29.2598 8 24 8C18.7401 8 14.2739 11.3825 12.652 16.0901C7.76664 16.7484 4 20.9344 4 26C4 31.5228 8.47716 36 14 36H17C18.1046 36 19 35.1046 19 34C19 32.8954 18.1046 32 17 32H14C10.6863 32 8 29.3138 8 26C8 22.6862 10.6863 20 14 20H14.2C15.1512 20 15.9708 19.3301 16.1601 18.3979Z"
            fill="#004225"
          />
          <path
            d="M31.4142 26.5858C32.1952 27.3668 32.1952 28.6332 31.4142 29.4142C30.6332 30.1952 29.3668 30.1952 28.5858 29.4142L26 26.8284V38C26 39.1046 25.1046 40 24 40C22.8954 40 22 39.1046 22 38V26.8284L19.4142 29.4142C18.6332 30.1952 17.3668 30.1952 16.5858 29.4142C15.8047 28.6332 15.8047 27.3668 16.5858 26.5858L22.5858 20.5858C23.3668 19.8047 24.6332 19.8047 25.4142 20.5858L31.4142 26.5858Z"
            fill="#004225"
          />
        </svg>

        <p class="text-sm font-normal text-semiDark mt-2">
          {{ name }}
        </p>
      </div>
    </label>
    <input type="file" id="fileUpload" @change="handleFileUpload" accept="image/*" hidden />
  </div>
</template>

<script>
export default {
  props: {
    name: String,
    preview: String,
  },
  data() {
    return {
      selectedFile: null,
      previewImage: null,
    };
  },
  methods: {
    handleFileUpload(event) {
      const file = event.target.files[0];
      if (file) {
        this.selectedFile = file;
        this.previewImage = URL.createObjectURL(file);

        this.$emit('file-selected', file);
      }
    },
  },
};
</script>

<style lang="scss" scoped>
.upload-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
}
.upload-box {
  width: 100%;
  height: 322px;
  border: 1px solid #e7eded;
  display: flex;
  justify-content: center;
  align-items: center;
  cursor: pointer;
  border-radius: 8px;

  @media (max-width: 992px) {
    height: 150px;
  }
}
.icon {
  width: 50px;
  height: 50px;
}
.preview {
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: 8px;
}
.upload-btn {
  background-color: #4a7c59;
  color: white;
  padding: 8px 16px;
  border: none;
  border-radius: 5px;
  cursor: pointer;
}
.upload-btn:disabled {
  background-color: #ccc;
  cursor: not-allowed;
}
</style>
