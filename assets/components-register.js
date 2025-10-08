
import componentProductGallery from "./component-product-gallery.js";
import componentProductQuantity from "./component-product-details.js";
import componentProductActions from "./component-product-actions.js";
import componentProductOptions from "./component-product-options.js";
import componentProductDetails from "./component-product-details.js";

export function registerComponents(app) {
  app.component("component-product-gallery", componentProductGallery)
  app.component("component-product-quantity", componentProductQuantity)
  app.component("component-product-options", componentProductOptions)
  app.component("component-product-actions", componentProductActions)
  app.component("component-product-details", componentProductDetails)
}
