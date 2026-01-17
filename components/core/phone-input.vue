<template>
  <div class="phone-input-container relative z-20">
    <label v-if="labelName" class="text-dark text-base font-normal mb-3 block">
      {{ labelName }}
    </label>

    <div class="phone-input-wrapper">
      <div class="flex items-center">
        <!-- اختيار الدولة -->
        <div class="relative">
          <button 
            @click="toggleCountryDropdown"
            type="button"
            class="px-1 py-2 h-[50px] border border-[#E8E8E8] rtl:border-l-0 rtl:rounded-r-full ltr:border-r-0 ltr:rounded-l-full focus:outline-none focus:border-primary bg-white w-[93px] flex items-center justify-center"
            :class="{ 'border-red-500': hasError }"
          >
            <span class="text-lg mr-1">{{
              getCountryFlag(selectedCountry)
            }}</span>
            <span class="text-sm">+{{ currentCountry.dialCode }}</span>
          </button>
          
          <!-- Dropdown للدول -->
          <div
            v-if="showCountryDropdown"
            class="absolute top-full left-0 bg-white rounded-2xl shadow-lg z-50 max-h-48 overflow-y-auto w-[300px]"
          >
            <div class="p-2">
              <input
                type="text"
                v-model="searchQuery"
                :placeholder="$t(`placeholder.phoneSearch`)"
                class="w-full px-3 py-2 border border-[#E5E7E7] rounded-md text-sm focus:outline-none focus:border-primary"
                @click.stop
              />
            </div>
            
            <div
              v-for="country in filteredCountries"
              :key="country.code"
              @click="selectCountry(country.code)"
              class="px-3 py-2 hover:bg-gray-100 cursor-pointer flex items-center justify-between"
            >
              <div class="flex items-center">
                <span class="text-lg mr-2">{{
                  getCountryFlag(country.code)
                }}</span>
                <div class="flex flex-col">
                  <span class="text-sm font-medium">{{ country.name }}</span>
                  <span class="text-xs text-gray-500">{{ country.nameAr }}</span>
                </div>
              </div>
              <span class="text-sm text-gray-500">+{{ country.dialCode }}</span>
            </div>
            
            <!-- رسالة عدم وجود نتائج -->
            <div v-if="filteredCountries.length === 0" class="px-3 py-4 text-center text-gray-500 text-sm">
              لا توجد نتائج
            </div>
          </div>
        </div>

        <!-- حقل رقم الهاتف -->
        <input
          ref="phoneInput"
          type="tel"
          :placeholder="placeholder"
          v-model="localPhoneNumber"
          @input="onInput"
          @focus="onFocus"
          @blur="onBlur"
          class="flex-1 px-4 py-3 border border-[#E8E8E8] rtl:rounded-l-full ltr:rounded-r-full focus:outline-none focus:border-primary ltr:text-left"
          :class="{ 'border-red-500': hasError }"
        />
      </div>
    </div>

    <div v-if="hasError" class="text-red-500 text-sm mt-1">
      {{ errorMessage }}
    </div>
  </div>
</template>

<script>
export default {
  name: "SimplePhoneInput",
  model: {
    prop: "value",
    event: "input",
  },
  props: {
    labelName: {
      type: String,
      default: "",
    },
    placeholder: {
      type: String,
      default: "",
    },
    value: {
      type: String,
      default: "",
    },
    errorMessage: {
      type: String,
      default: "",
    },
    initialCountry: {
      type: String,
      default: "jo",
    },
    phonecode: {
      type: String,
      default: "962",
    },
    min: {
      type: String,
      default: "0",
    },
  },
  data() {
    return {
      selectedCountry: this.initialCountry,
      localPhoneNumber: "",
      showCountryDropdown: false,
      searchQuery: "",
      countryData: {
        sa: { code: "sa", dialCode: "966", name: "Saudi Arabia", nameAr: "السعودية" },
        eg: { code: "eg", dialCode: "20", name: "Egypt", nameAr: "مصر" },
        ae: { code: "ae", dialCode: "971", name: "UAE", nameAr: "الإمارات" },
        kw: { code: "kw", dialCode: "965", name: "Kuwait", nameAr: "الكويت" },
        bh: { code: "bh", dialCode: "973", name: "Bahrain", nameAr: "البحرين" },
        om: { code: "om", dialCode: "968", name: "Oman", nameAr: "عمان" },
        qa: { code: "qa", dialCode: "974", name: "Qatar", nameAr: "قطر" },
        jo: { code: "jo", dialCode: "962", name: "Jordan", nameAr: "الأردن" },
        lb: { code: "lb", dialCode: "961", name: "Lebanon", nameAr: "لبنان" },
        sy: { code: "sy", dialCode: "963", name: "Syria", nameAr: "سوريا" },
        iq: { code: "iq", dialCode: "964", name: "Iraq", nameAr: "العراق" },
        ly: { code: "ly", dialCode: "218", name: "Libya", nameAr: "ليبيا" },
        tn: { code: "tn", dialCode: "216", name: "Tunisia", nameAr: "تونس" },
        dz: { code: "dz", dialCode: "213", name: "Algeria", nameAr: "الجزائر" },
        ma: { code: "ma", dialCode: "212", name: "Morocco", nameAr: "المغرب" },
        sd: { code: "sd", dialCode: "249", name: "Sudan", nameAr: "السودان" },
        ye: { code: "ye", dialCode: "967", name: "Yemen", nameAr: "اليمن" },
        ps: { code: "ps", dialCode: "970", name: "Palestine", nameAr: "فلسطين" },
        tr: { code: "tr", dialCode: "90", name: "Turkey", nameAr: "تركيا" },
        ir: { code: "ir", dialCode: "98", name: "Iran", nameAr: "إيران" },
        pk: { code: "pk", dialCode: "92", name: "Pakistan", nameAr: "باكستان" },
        af: { code: "af", dialCode: "93", name: "Afghanistan", nameAr: "أفغانستان" },
        bd: { code: "bd", dialCode: "880", name: "Bangladesh", nameAr: "بنغلاديش" },
        in: { code: "in", dialCode: "91", name: "India", nameAr: "الهند" },
        lk: { code: "lk", dialCode: "94", name: "Sri Lanka", nameAr: "سريلانكا" },
        np: { code: "np", dialCode: "977", name: "Nepal", nameAr: "نيبال" },
        mm: { code: "mm", dialCode: "95", name: "Myanmar", nameAr: "ميانمار" },
        th: { code: "th", dialCode: "66", name: "Thailand", nameAr: "تايلاند" },
        vn: { code: "vn", dialCode: "84", name: "Vietnam", nameAr: "فيتنام" },
        id: { code: "id", dialCode: "62", name: "Indonesia", nameAr: "إندونيسيا" },
        my: { code: "my", dialCode: "60", name: "Malaysia", nameAr: "ماليزيا" },
        sg: { code: "sg", dialCode: "65", name: "Singapore", nameAr: "سنغافورة" },
        ph: { code: "ph", dialCode: "63", name: "Philippines", nameAr: "الفلبين" },
        cn: { code: "cn", dialCode: "86", name: "China", nameAr: "الصين" },
        jp: { code: "jp", dialCode: "81", name: "Japan", nameAr: "اليابان" },
        kr: { code: "kr", dialCode: "82", name: "South Korea", nameAr: "كوريا الجنوبية" },
        us: { code: "us", dialCode: "1", name: "United States", nameAr: "الولايات المتحدة" },
        ca: { code: "ca", dialCode: "1", name: "Canada", nameAr: "كندا" },
        gb: { code: "gb", dialCode: "44", name: "United Kingdom", nameAr: "المملكة المتحدة" },
        de: { code: "de", dialCode: "49", name: "Germany", nameAr: "ألمانيا" },
        fr: { code: "fr", dialCode: "33", name: "France", nameAr: "فرنسا" },
        it: { code: "it", dialCode: "39", name: "Italy", nameAr: "إيطاليا" },
        es: { code: "es", dialCode: "34", name: "Spain", nameAr: "إسبانيا" },
        nl: { code: "nl", dialCode: "31", name: "Netherlands", nameAr: "هولندا" },
        be: { code: "be", dialCode: "32", name: "Belgium", nameAr: "بلجيكا" },
        ch: { code: "ch", dialCode: "41", name: "Switzerland", nameAr: "سويسرا" },
        at: { code: "at", dialCode: "43", name: "Austria", nameAr: "النمسا" },
        se: { code: "se", dialCode: "46", name: "Sweden", nameAr: "السويد" },
        no: { code: "no", dialCode: "47", name: "Norway", nameAr: "النرويج" },
        dk: { code: "dk", dialCode: "45", name: "Denmark", nameAr: "الدنمارك" },
        fi: { code: "fi", dialCode: "358", name: "Finland", nameAr: "فنلندا" },
        pl: { code: "pl", dialCode: "48", name: "Poland", nameAr: "بولندا" },
        cz: { code: "cz", dialCode: "420", name: "Czech Republic", nameAr: "جمهورية التشيك" },
        hu: { code: "hu", dialCode: "36", name: "Hungary", nameAr: "المجر" },
        ro: { code: "ro", dialCode: "40", name: "Romania", nameAr: "رومانيا" },
        bg: { code: "bg", dialCode: "359", name: "Bulgaria", nameAr: "بلغاريا" },
        gr: { code: "gr", dialCode: "30", name: "Greece", nameAr: "اليونان" },
        pt: { code: "pt", dialCode: "351", name: "Portugal", nameAr: "البرتغال" },
        ie: { code: "ie", dialCode: "353", name: "Ireland", nameAr: "أيرلندا" },
        ru: { code: "ru", dialCode: "7", name: "Russia", nameAr: "روسيا" },
        ua: { code: "ua", dialCode: "380", name: "Ukraine", nameAr: "أوكرانيا" },
        by: { code: "by", dialCode: "375", name: "Belarus", nameAr: "بيلاروسيا" },
        kz: { code: "kz", dialCode: "7", name: "Kazakhstan", nameAr: "كازاخستان" },
        uz: { code: "uz", dialCode: "998", name: "Uzbekistan", nameAr: "أوزبكستان" },
        kg: { code: "kg", dialCode: "996", name: "Kyrgyzstan", nameAr: "قيرغيزستان" },
        tj: { code: "tj", dialCode: "992", name: "Tajikistan", nameAr: "طاجيكستان" },
        tm: { code: "tm", dialCode: "993", name: "Turkmenistan", nameAr: "تركمانستان" },
        az: { code: "az", dialCode: "994", name: "Azerbaijan", nameAr: "أذربيجان" },
        am: { code: "am", dialCode: "374", name: "Armenia", nameAr: "أرمينيا" },
        ge: { code: "ge", dialCode: "995", name: "Georgia", nameAr: "جورجيا" },
        il: { code: "il", dialCode: "972", name: "Israel", nameAr: "إسرائيل" },
        cy: { code: "cy", dialCode: "357", name: "Cyprus", nameAr: "قبرص" },
        mt: { code: "mt", dialCode: "356", name: "Malta", nameAr: "مالطا" },
        is: { code: "is", dialCode: "354", name: "Iceland", nameAr: "آيسلندا" },
        lu: { code: "lu", dialCode: "352", name: "Luxembourg", nameAr: "لوكسمبورغ" },
        li: { code: "li", dialCode: "423", name: "Liechtenstein", nameAr: "ليختنشتاين" },
        mc: { code: "mc", dialCode: "377", name: "Monaco", nameAr: "موناكو" },
        sm: { code: "sm", dialCode: "378", name: "San Marino", nameAr: "سان مارينو" },
        va: { code: "va", dialCode: "379", name: "Vatican City", nameAr: "الفاتيكان" },
        ad: { code: "ad", dialCode: "376", name: "Andorra", nameAr: "أندورا" },
        br: { code: "br", dialCode: "55", name: "Brazil", nameAr: "البرازيل" },
        ar: { code: "ar", dialCode: "54", name: "Argentina", nameAr: "الأرجنتين" },
        cl: { code: "cl", dialCode: "56", name: "Chile", nameAr: "تشيلي" },
        co: { code: "co", dialCode: "57", name: "Colombia", nameAr: "كولومبيا" },
        pe: { code: "pe", dialCode: "51", name: "Peru", nameAr: "بيرو" },
        ve: { code: "ve", dialCode: "58", name: "Venezuela", nameAr: "فنزويلا" },
        mx: { code: "mx", dialCode: "52", name: "Mexico", nameAr: "المكسيك" },
        cu: { code: "cu", dialCode: "53", name: "Cuba", nameAr: "كوبا" },
        jm: { code: "jm", dialCode: "1876", name: "Jamaica", nameAr: "جامايكا" },
        tt: { code: "tt", dialCode: "1868", name: "Trinidad and Tobago", nameAr: "ترينيداد وتوباغو" },
        bb: { code: "bb", dialCode: "1246", name: "Barbados", nameAr: "باربادوس" },
        au: { code: "au", dialCode: "61", name: "Australia", nameAr: "أستراليا" },
        nz: { code: "nz", dialCode: "64", name: "New Zealand", nameAr: "نيوزيلندا" },
        za: { code: "za", dialCode: "27", name: "South Africa", nameAr: "جنوب أفريقيا" },
        ng: { code: "ng", dialCode: "234", name: "Nigeria", nameAr: "نيجيريا" },
        ke: { code: "ke", dialCode: "254", name: "Kenya", nameAr: "كينيا" },
        et: { code: "et", dialCode: "251", name: "Ethiopia", nameAr: "إثيوبيا" },
      },
    };
  },
  computed: {
    hasError() {
      return !!this.errorMessage;
    },
    currentCountry() {
      return this.countryData[this.selectedCountry];
    },
    sortedCountries() {
      return Object.values(this.countryData).sort((a, b) =>
        a.name.localeCompare(b.name)
      );
    },
    filteredCountries() {
      if (!this.searchQuery) {
        return this.sortedCountries
      }
      
      const query = this.searchQuery.toLowerCase()
      return this.sortedCountries.filter(country => 
        country.name.toLowerCase().includes(query) ||
        (country.nameAr && country.nameAr.includes(query)) ||
        country.dialCode.includes(query) ||
        country.code.toLowerCase().includes(query)
      )
    },
  },
  watch: {
    value: {
      handler(newValue) {
        if (newValue && newValue !== this.localPhoneNumber) {
          this.parsePhoneNumber(newValue);
        }
      },
      immediate: true,
    },
    initialCountry: {
      handler(newCountry) {
        this.selectedCountry = newCountry;
      },
      immediate: true,
    },
  },
  mounted() {
    // إضافة event listener لإغلاق dropdown عند النقر خارجه
    document.addEventListener("click", this.handleClickOutside);
  },
  beforeDestroy() {
    // إزالة event listener عند تدمير المكون
    document.removeEventListener("click", this.handleClickOutside);
  },
  methods: {
    parsePhoneNumber(phoneNumber) {
      // إزالة رمز الدولة من الرقم إذا كان موجوداً
      let number = phoneNumber.replace(/^\+/, "");
      
      // البحث عن رمز الدولة
      for (const [country, data] of Object.entries(this.countryData)) {
        if (number.startsWith(data.dialCode)) {
          this.selectedCountry = country;
          this.localPhoneNumber = number.substring(data.dialCode.length);
          return;
        }
      }
      
      // إذا لم يتم العثور على رمز دولة، استخدم الرقم كما هو
      this.localPhoneNumber = number;
    },

    getFullPhoneNumber() {
      const country = this.currentCountry;
      const phone = this.localPhoneNumber.replace(/\D/g, ""); // إزالة كل شيء ما عدا الأرقام
      return `+${country.dialCode}${phone}`;
    },

    onInput() {
      // إزالة كل شيء ما عدا الأرقام
      this.localPhoneNumber = this.localPhoneNumber.replace(/\D/g, "");
      
      const fullNumber = this.getFullPhoneNumber();
      this.$emit("input", fullNumber);
      
      // للتأكد من القيمة
      console.log("Phone Input Value:", fullNumber);
      console.log("Local Number:", this.localPhoneNumber);
      console.log("Country:", this.selectedCountry);
    },

    toggleCountryDropdown() {
      this.showCountryDropdown = !this.showCountryDropdown;
      if (!this.showCountryDropdown) {
        this.searchQuery = '';
      }
    },

    selectCountry(countryCode) {
      this.selectedCountry = countryCode;
      this.showCountryDropdown = false;
      this.searchQuery = '';
      
      const country = this.currentCountry;
      this.$emit("country-change", {
        countryCode: country.code,
        dialCode: country.dialCode,
        countryName: country.name,
      });
      
      // إعادة حساب الرقم الكامل
      const fullNumber = this.getFullPhoneNumber();
      this.$emit("input", fullNumber);

      console.log("Country Changed:", country);
      console.log("New Full Number:", fullNumber);
    },

    getCountryFlag(countryCode) {
      const flagEmojis = {
        sa: "🇸🇦",
        eg: "🇪🇬",
        ae: "🇦🇪",
        kw: "🇰🇼",
        bh: "🇧🇭",
        om: "🇴🇲",
        qa: "🇶🇦",
        jo: "🇯🇴",
        lb: "🇱🇧",
        sy: "🇸🇾",
        iq: "🇮🇶",
        ly: "🇱🇾",
        tn: "🇹🇳",
        dz: "🇩🇿",
        ma: "🇲🇦",
        sd: "🇸🇩",
        ye: "🇾🇪",
        ps: "🇵🇸",
        tr: "🇹🇷",
        ir: "🇮🇷",
        pk: "🇵🇰",
        af: "🇦🇫",
        bd: "🇧🇩",
        in: "🇮🇳",
        lk: "🇱🇰",
        np: "🇳🇵",
        mm: "🇲🇲",
        th: "🇹🇭",
        vn: "🇻🇳",
        id: "🇮🇩",
        my: "🇲🇾",
        sg: "🇸🇬",
        ph: "🇵🇭",
        cn: "🇨🇳",
        jp: "🇯🇵",
        kr: "🇰🇷",
        us: "🇺🇸",
        ca: "🇨🇦",
        gb: "🇬🇧",
        de: "🇩🇪",
        fr: "🇫🇷",
        it: "🇮🇹",
        es: "🇪🇸",
        nl: "🇳🇱",
        be: "🇧🇪",
        ch: "🇨🇭",
        at: "🇦🇹",
        se: "🇸🇪",
        no: "🇳🇴",
        dk: "🇩🇰",
        fi: "🇫🇮",
        pl: "🇵🇱",
        cz: "🇨🇿",
        hu: "🇭🇺",
        ro: "🇷🇴",
        bg: "🇧🇬",
        gr: "🇬🇷",
        pt: "🇵🇹",
        ie: "🇮🇪",
        ru: "🇷🇺",
        ua: "🇺🇦",
        by: "🇧🇾",
        kz: "🇰🇿",
        uz: "🇺🇿",
        kg: "🇰🇬",
        tj: "🇹🇯",
        tm: "🇹🇲",
        az: "🇦🇿",
        am: "🇦🇲",
        ge: "🇬🇪",
        il: "🇮🇱",
        cy: "🇨🇾",
        mt: "🇲🇹",
        is: "🇮🇸",
        lu: "🇱🇺",
        li: "🇱🇮",
        mc: "🇲🇨",
        sm: "🇸🇲",
        va: "🇻🇦",
        ad: "🇦🇩",
        br: "🇧🇷",
        ar: "🇦🇷",
        cl: "🇨🇱",
        co: "🇨🇴",
        pe: "🇵🇪",
        ve: "🇻🇪",
        mx: "🇲🇽",
        cu: "🇨🇺",
        jm: "🇯🇲",
        tt: "🇹🇹",
        bb: "🇧🇧",
        au: "🇦🇺",
        nz: "🇳🇿",
        za: "🇿🇦",
        ng: "🇳🇬",
        ke: "🇰🇪",
        et: "🇪🇹",
      };
      return flagEmojis[countryCode] || "🏳️";
    },

    onFocus() {
      // لا يوجد validation مسبق
    },

    onBlur() {
      // لا يوجد validation مسبق
    },

    getPhoneData() {
      const country = this.currentCountry;
      const fullNumber = this.getFullPhoneNumber();
      
      return {
        phone: fullNumber,
        countryCode: country.code,
        dialCode: country.dialCode,
        countryName: country.name,
      };
    },

    getCurrentValue() {
      return this.getFullPhoneNumber();
    },

    setValue(value) {
      this.parsePhoneNumber(value);
    },

    handleClickOutside(event) {
      // إغلاق dropdown إذا تم النقر خارجه
      if (!this.$el.contains(event.target)) {
        this.showCountryDropdown = false;
      }
    },
  },
};
</script>

<style scoped>
.phone-input-container {
  margin-bottom: 1rem;
}

.phone-input-wrapper {
  position: relative;
}

/* تخصيص مظهر select */
select {
  cursor: pointer;
}

select:focus {
  outline: none;
  border-color: #007bff;
  box-shadow: 0 0 0 2px rgba(0, 123, 255, 0.25);
}

/* حالة الخطأ */
select.error,
input.error {
  border-color: #dc3545;
}

select.error:focus,
input.error:focus {
  border-color: #dc3545;
  box-shadow: 0 0 0 2px rgba(220, 53, 69, 0.25);
}
</style> 
