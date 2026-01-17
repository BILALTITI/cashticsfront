import Vue from "vue";
import { mapGetters } from "vuex";
import inputField from "@/components/core/inputField";
import CustomCheckbox from "@/components/core/CustomCheckbox";
import CustomRadio from "@/components/core/CustomRadio";
import customButton from "@/components/core/customButton";
import formSelect from "@/components/core/formSelect";
import TextArea from "@/components/core/TextArea";
import CustomHeading from "@/components/core/CustomHeading";
import CustomLoader from "@/components/core/CustomLoader";
// import successModal from "@/components/core/success-modal";
import vError from "@/components/v-error";
import Cookies from "js-cookie";

const Mix = {
  install(Vue, options) {
    Vue.component("inputField", inputField);
    Vue.component("CustomCheckbox", CustomCheckbox);
    Vue.component("CustomRadio", CustomRadio);
    Vue.component("customButton", customButton);
    Vue.component("formSelect", formSelect);
    Vue.component("TextArea", TextArea);
    Vue.component("CustomHeading", CustomHeading);
    Vue.component("CustomLoader", CustomLoader);
    // Vue.component("success-modal", successModal);
    Vue.component("v-error", vError);

    Vue.mixin({
      data() {
        return {
          number: ''
        }
      },

      computed: {
        ...mapGetters({
          serverErrors: "errors/serverErrors",
          getQuery: "query/getQuery",
        }),

        locale() { return this.$i18n.locale },

        isrtl() {
          return this.$t(`app.dir`) === "rtl";
        },
      },

      methods: {
        async handleSourceClicks(data) {
          const formData = {
            ...data,
            identifier: data.identifier || 'website'
          }
          await this.$axios.post('site/add_click', formData)
        },
        replaceQuery() {
          const query = Object.assign({}, this.$route.query);
          query.nan = undefined;
          return this.$router.replace({ query }).catch(() => {});
        },

        register() {
          const register = new CustomEvent("event:register");
          document.dispatchEvent(register);

          Cookies.remove(`_source`);
        },

        callus(number) {
          const call = new CustomEvent("event:call");
          document.dispatchEvent(call);

          window.open(`tel:+966${number}`);
        },

        whatsapp(number) {
          const whatsapp = new CustomEvent("event:whatsapp");
          document.dispatchEvent(whatsapp);

          window.open(`https://wa.me/966${number}`);
        },

        mailto(email) {
          const mailto = new CustomEvent("event:mailto");
          document.dispatchEvent(mailto);

          window.open(`mailto:${email}`);
        },

        googleMap(maps) {
          const mailto = new CustomEvent("event:https://goo.gl/maps/");
          document.dispatchEvent(mailto);

          window.open(`${maps}`);
        },

        scrollTo(element, offset = 0) {
          const to = document.querySelectorAll(element)[0];
          if (to) {
            const y = to.getBoundingClientRect().top + window.scrollY;
            window.scroll({ top: y - offset, behavior: "smooth" });
          }
        },
      },
    });
  },
};

Vue.use(Mix);
