# Bug Report – `js/cart.js`

<!-- AI-assisted (Antigravity), checked by me -->
| # | Function | What the user sees | Cause in the code | Fix | How I found it |
| --- | --- | --- | --- | --- | --- |
| 1 | `addToCart` | Adding a second different product overwrites the first item instead of adding a new entry | `item.id = product.id` assigned instead of comparing | Changed `=` to `===` (`item.id === product.id`) | TODO - user to write honestly |
| 2 | `addToCart` | Clicking "Add to cart" again on the same product leaves quantity at `1` | `existing.qty + 1;` computed the value without saving it | Changed to `existing.qty += 1;` | TODO - user to write honestly |
| 3 | `removeFromCart` | Removing one item deletes all items after it, or removes the last item if ID is missing | `cart.splice(index)` had no delete count and no `-1` check | Added `if (index === -1) return;` and changed to `cart.splice(index, 1)` | TODO - user to write honestly |
| 4 | `removeFromCart` | Removing an item updates the array but header count and total do not change | `renderCart()` was never called at the end of `removeFromCart` | Added `renderCart();` after `cart.splice(index, 1);` | TODO - user to write honestly |
| 5 | `getCartTotal` | Adding/removing items crashes with a `TypeError` and `#cart-total` never updates | Loop condition `i <= cart.length` read past the end of `cart` | Changed `i <= cart.length` to `i < cart.length` | TODO - user to write honestly |
| 6 | `renderCart` | Header item count shows number of distinct products instead of total quantity | `document.getElementById("cart-count").textContent = cart.length` | Summed all `item.qty` values with `cart.reduce(...)` | TODO - user to write honestly |
