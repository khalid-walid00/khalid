export default {
  name: "component-product-actions",
  props: ["product", "quantity"],
  emits: ["add-to-cart", "buy-now"],
  template: `
    <div class="flex flex-col sm:flex-row items-center gap-4 pt-4">
      <!-- Add to Cart -->
      <button class="w-full flex-1 bg-[#F59A57] text-white font-bold py-3.5 px-6 rounded-lg flex items-center justify-center gap-2 shadow-md"
              @click="$emit('add-to-cart', product, quantity)">
        <span class="material-symbols-outlined">shopping_cart</span>
        <span>إضافة للسلة</span>
      </button>

      <!-- Buy Now -->
      <button class="w-full main-brand-color-border border-2 main-brand-color-text font-bold py-3.5 px-6 rounded-lg hover:bg-[#F59A57]/10"
              @click="$emit('buy-now', product, quantity)">
        إشتري الآن
      </button>
    </div>
  `
};
