# Shopify Links Found in HTML

These links reference Shopify functionality that you'll need to replace with your own implementation or remove:

## Account/Authentication Links
- `https://lbignite.co/customer_authentication/redirect?locale=en&region_country=US` - Login/account page

## Cart/Checkout Links  
- `https://lbignite.co/cart` - View cart page
- `https://lbignite.co/cart/add` - Add to cart API endpoint
- `https://lbignite.co/cart/change` - Modify cart API endpoint
- `https://lbignite.co/cart/update` - Update cart API endpoint

## Product Links
- `https://lbignite.co/products/round-above-ground-outdoor-swimming-pool-with-pump-10x30` - This product page
- `/products/round-above-ground-outdoor-swimming-pool-with-pump-10x30` - Relative product URL

## Other Shopify URLs
- `y6nwxd-rm.myshopify.com` - Your Shopify store domain (found in scripts)
- `https://lbignite.co/cdn/shopifycloud/*` - Shopify checkout system files (many prefetch links)
- `shop.app` - Shopify Shop Pay integration
- `https://lbignite.co/api/collect` - Analytics collection endpoint

## Tracking/Analytics Scripts (REMOVED)
The following have been identified and should be removed:
- Trekkie (Shopify Analytics) - `trekkie.storefront.40cf76d5f324d17d3a4347e25c36a3e219ef9f79.min.js`
- Web Pixels Manager - Analytics framework
- Monorail - Shopify metrics collection
- Shop Events Listener
- Shopify Perf Kit - Performance monitoring

## API/Configuration in Scripts
The HTML contains embedded Shopify data including:
- Shop ID: `94186111254`
- Store domain: `y6nwxd-rm.myshopify.com`
- Checkout token: Present in meta tags
- Payment configuration: Apple Pay, Shop Pay, Google Pay, PayPal
