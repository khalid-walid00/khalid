export default {
  name: "component-product-options",
  props: ["options"],
  data() {
    return {
      selected: {}
    };
  },
  methods: {
    selectOption(optionId, valueId) {
      this.$set(this.selected, optionId, valueId);
    }
  },
  template: `
    <div class="border-t border-gray-200 pt-5 space-y-5">
      <div v-for="option in options" :key="option._id">
        <h3 class="text-base font-semibold text-gray-800 mb-3">{{ option.title }}</h3>
        <div class="flex items-center gap-3">
          <button v-for="value in option.values" :key="value._id"
            class="px-5 py-2 border rounded bg-white text-gray-700 hover:bg-[#F4F4F4]"
            :class="selected[option._id] === value._id ? 'main-brand-color-border size-active text-gray-800 shadow-sm' : ''"
            @click="selectOption(option._id, value._id)">
            {{ value.title }}
          </button>
        </div>
      </div>
    </div>
  `
};
