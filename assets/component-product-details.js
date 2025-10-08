// component-product-details.js
import productLogic from "./product.js";

export default {
  name: "component-product-details",
  props: ["product"],
  emits: ["update:quantity"],
  mixins: [productLogic],
  methods: {
    submitForm() {
      this.buyNowProduct({
        data: {
          productId: this.product._id,
          quantity: this.productQuantity,
          options: this.selectedOptions,
        },
      });
    },
  },
  template: `
  <form class="flex flex-col gap-8" @submit.prevent="submitForm" id="productForm">
    <div class="flex flex-col justify-center space-y-5">
      <!-- Rating -->
      <div class="flex items-center space-x-1 space-x-reverse">
        <div class="flex text-yellow-400 rating-stars">
          <span v-for="i in 5" :key="i" class="material-symbols-outlined !text-xl" style="font-variation-settings: 'FILL' 1;">star</span>
        </div>
        <span class="text-gray-500 text-sm font-medium">6 تقييمات</span>
      </div>

      <!-- Title & Price -->
      <slot name="title"></slot>
        <div class="flex items-baseline space-x-3 space-x-reverse">
                    <span
                        x-text="context.product.pricing.price + ' ' + globals.app.generalSettings.currency.currencySymbol"
                        class="text-3xl font-bold text-primary"></span>
                    <span
                        x-text="context.product.pricing.compareAtPrice + ' ' + globals.app.generalSettings.currency.currencySymbol"
                        class="text-lg text-gray-400 line-through"></span>
                </div>


      <!-- Description -->
      <slot name="description"></slot>
<div class="border-t border-gray-200 pt-5 space-y-5">
                    <!-- Size Selector -->
                    <div>
                        <h3 class="text-base font-semibold text-gray-800 mb-3">الحجم:</h3>
                        <div id="sizeSelector" class="flex items-center space-x-3 space-x-reverse">
                            <button
                                class="size-button px-5 py-2 rounded-none border size-active text-gray-800 shadow-sm"
                                data-size="كبير">كبير</button>
                            <button
                                class="size-button px-5 py-2 rounded-none border bg-white text-gray-700 hover:bg-[#F4F4F4]"
                                data-size="متوسط">متوسط</button>
                            <button
                                class="size-button px-5 py-2 rounded-none border bg-white text-gray-700 hover:bg-[#F4F4F4]"
                                data-size="صغير">صغير</button>
                        </div>
                    </div>

                    <!-- Color Selector -->
                    <div>
                        <h3 class="text-base font-semibold text-gray-800 mb-3">الألوان:</h3>
                        <div id="colorSelector" class="flex items-center space-x-3 space-x-reverse">
                            <button
                                class="color-swatch w-8 h-8 rounded-full bg-gray-800 ring-2 ring-offset-2 main-brand-color-ring"
                                data-color="أسود" aria-label="أسود"></button>
                            <button class="color-swatch w-8 h-8 rounded-full bg-gray-400" data-color="رمادي"
                                aria-label="رمادي"></button>
                            <button class="color-swatch w-8 h-8 rounded-full bg-yellow-500" data-color="أصفر"
                                aria-label="أصفر"></button>
                        </div>
                    </div>
                </div>
      <!-- Actions -->
      <div class="flex flex-col sm:flex-row items-center gap-4 pt-4">
        <button  type="button" @click="addProductToCart(product._id, productQuantity, selectedOptions)"
          class="w-full flex-1 bg-primary text-white font-bold py-3.5 px-6 rounded-lg flex items-center justify-center gap-2 shadow-md">
          <span class="material-symbols-outlined">shopping_cart</span>
          <span>إضافة للسلة</span>
        </button>

        <div class="flex items-center border border-gray-300 rounded-lg">
          <button type="button" @click="decreaseProductItem" class="px-4 py-3">-</button>
          <input type="text" :value="productQuantity" class="w-12 text-center" readonly>
          <button type="button" @click="increaseProductItem" class="px-4 py-3">+</button>
        </div>
      </div>

      <button type="submit" type="submit"
                  name="buyNow"
                  value="buyNow"
        :disabled="productQuantity == 0 || loading.buyNow"
        class="w-full main-brand-color-border border-2 main-brand-color-text font-bold py-3.5 px-6 rounded-lg">
        إشتري الآن
      </button>
    </div>
  </form>
  `,
};
