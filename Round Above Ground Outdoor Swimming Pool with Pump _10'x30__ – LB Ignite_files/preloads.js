
    (function() {
      var preconnectOrigins = ["https://cdn.shopify.com"];
      var scripts = ["/cdn/shopifycloud/checkout-web/assets/c1/polyfills.CgsWKOqO.js","/cdn/shopifycloud/checkout-web/assets/c1/app.DWR6jDrd.js","/cdn/shopifycloud/checkout-web/assets/c1/dist-vendor.ltnWoGUL.js","/cdn/shopifycloud/checkout-web/assets/c1/browser.BPEUR4x6.js","/cdn/shopifycloud/checkout-web/assets/c1/utilities-FullScreenBackground.BSlRwix2.js","/cdn/shopifycloud/checkout-web/assets/c1/graphql-unactionable-errors.CTtb6GFr.js","/cdn/shopifycloud/checkout-web/assets/c1/actions-shop-discount-offer.BYRQ5luF.js","/cdn/shopifycloud/checkout-web/assets/c1/utilities-alternativePaymentCurrency.0bs5lTOg.js","/cdn/shopifycloud/checkout-web/assets/c1/utilities-shared.BGPLfI7z.js","/cdn/shopifycloud/checkout-web/assets/c1/utils-BusinessCustomerShippingAddressManager.DTxc8GDW.js","/cdn/shopifycloud/checkout-web/assets/c1/helpers-shared.BwN5RSIX.js","/cdn/shopifycloud/checkout-web/assets/c1/shop-pay-Page.nz5E82fb.js","/cdn/shopifycloud/checkout-web/assets/c1/images-flag-icon.C_eXYJRt.js","/cdn/shopifycloud/checkout-web/assets/c1/images-payment-icon.D2Fpq5Mq.js","/cdn/shopifycloud/checkout-web/assets/c1/locale-en.CPcIxq2M.js","/cdn/shopifycloud/checkout-web/assets/c1/page-OnePage.CZVcJhGt.js","/cdn/shopifycloud/checkout-web/assets/c1/Captcha-MarketsProDisclaimer.DPTKEACj.js","/cdn/shopifycloud/checkout-web/assets/c1/Menu-CrossBorderConsolidation.BBXeFLBh.js","/cdn/shopifycloud/checkout-web/assets/c1/hooks-useSubscribeMessenger.CaTjeXxX.js","/cdn/shopifycloud/checkout-web/assets/c1/types-useHasOrdersFromMultipleShops.EstbghWf.js","/cdn/shopifycloud/checkout-web/assets/c1/utilities-PaymentButtons.7MO4X49P.js","/cdn/shopifycloud/checkout-web/assets/c1/icons-OffsitePaymentFailed.DR_g70Jm.js","/cdn/shopifycloud/checkout-web/assets/c1/hooks-useSuppressShopPayModalOnLoad.BVPq1dkn.js","/cdn/shopifycloud/checkout-web/assets/c1/BuyWithPrimeChangeLink-VaultedPayment.AL7LRW71.js","/cdn/shopifycloud/checkout-web/assets/c1/DeliveryMacros-ShippingGroupsSummaryLine.Ba0zRsb0.js","/cdn/shopifycloud/checkout-web/assets/c1/MerchandisePreviewThumbnail-StackedMerchandisePreview.Dfr1GRhi.js","/cdn/shopifycloud/checkout-web/assets/c1/Map-PickupPointCarrierLogo._GOtxeFB.js","/cdn/shopifycloud/checkout-web/assets/c1/hooks.Bq5wqoCe.js","/cdn/shopifycloud/checkout-web/assets/c1/PostPurchaseShouldRender-LocalizationExtensionField.B5Br6Kxa.js","/cdn/shopifycloud/checkout-web/assets/c1/graphql-ShopPayOptInDisclaimer.C9JmzFIZ.js","/cdn/shopifycloud/checkout-web/assets/c1/adapter-RememberMeDescriptionText.CPpe1zv_.js","/cdn/shopifycloud/checkout-web/assets/c1/utilities-MobileOrderSummary.UW0xlT2b.js","/cdn/shopifycloud/checkout-web/assets/c1/hooks-OrderEditVaultedDelivery.7a6xLijm.js","/cdn/shopifycloud/checkout-web/assets/c1/captcha-SeparatePaymentsNotice.SoA6M4q1.js","/cdn/shopifycloud/checkout-web/assets/c1/StockProblems-StockProblemsLineItemList.CK5Lf6tX.js","/cdn/shopifycloud/checkout-web/assets/c1/redemption-useShopCashCheckoutEligibility.sueBbp1p.js","/cdn/shopifycloud/checkout-web/assets/c1/negotiated-ShipmentBreakdown.Ca1I_krG.js","/cdn/shopifycloud/checkout-web/assets/c1/hooks-MerchandiseModal.C-JvF3MJ.js","/cdn/shopifycloud/checkout-web/assets/c1/utilities-shipping-options.t7tCQOvE.js","/cdn/shopifycloud/checkout-web/assets/c1/graphql-DutyOptions.CLRv0hC0.js","/cdn/shopifycloud/checkout-web/assets/c1/DeliveryInstructionsFooter-ShippingMethodSelector.B5orxyXM.js","/cdn/shopifycloud/checkout-web/assets/c1/hooks-SubscriptionPriceBreakdown.BHaJuf5x.js"];
      var styles = ["/cdn/shopifycloud/checkout-web/assets/c1/assets/app.Ct4r0T82.css","/cdn/shopifycloud/checkout-web/assets/c1/assets/FullScreenBackground.CfHxiIwO.css","/cdn/shopifycloud/checkout-web/assets/c1/assets/Page.Dv9ke6cP.css","/cdn/shopifycloud/checkout-web/assets/c1/assets/OnePage.BB2ha-x7.css","/cdn/shopifycloud/checkout-web/assets/c1/assets/CrossBorderConsolidation.CvXXnYCy.css","/cdn/shopifycloud/checkout-web/assets/c1/assets/LocalizationExtensionField.CFFbuBu-.css","/cdn/shopifycloud/checkout-web/assets/c1/assets/MobileOrderSummary.Cko1fUoG.css","/cdn/shopifycloud/checkout-web/assets/c1/assets/OrderEditVaultedDelivery.CSQKPDv7.css","/cdn/shopifycloud/checkout-web/assets/c1/assets/useSubscribeMessenger.BrcQzLuH.css","/cdn/shopifycloud/checkout-web/assets/c1/assets/DutyOptions.LcqrKXE1.css","/cdn/shopifycloud/checkout-web/assets/c1/assets/VaultedPayment.OxMVm7u-.css","/cdn/shopifycloud/checkout-web/assets/c1/assets/PickupPointCarrierLogo.cbVP6Hp_.css","/cdn/shopifycloud/checkout-web/assets/c1/assets/OffsitePaymentFailed.BxwwfmsJ.css","/cdn/shopifycloud/checkout-web/assets/c1/assets/StackedMerchandisePreview.D6OuIVjc.css","/cdn/shopifycloud/checkout-web/assets/c1/assets/ShippingMethodSelector.B0hio2RO.css","/cdn/shopifycloud/checkout-web/assets/c1/assets/SubscriptionPriceBreakdown.BSemv9tH.css"];
      var fontPreconnectUrls = [];
      var fontPrefetchUrls = [];
      var imgPrefetchUrls = [];

      function preconnect(url, callback) {
        var link = document.createElement('link');
        link.rel = 'dns-prefetch preconnect';
        link.href = url;
        link.crossOrigin = '';
        link.onload = link.onerror = callback;
        document.head.appendChild(link);
      }

      function preconnectAssets() {
        var resources = preconnectOrigins.concat(fontPreconnectUrls);
        var index = 0;
        (function next() {
          var res = resources[index++];
          if (res) preconnect(res, next);
        })();
      }

      function prefetch(url, as, callback) {
        var link = document.createElement('link');
        if (link.relList.supports('prefetch')) {
          link.rel = 'prefetch';
          link.fetchPriority = 'low';
          link.as = as;
          if (as === 'font') link.type = 'font/woff2';
          link.href = url;
          link.crossOrigin = '';
          link.onload = link.onerror = callback;
          document.head.appendChild(link);
        } else {
          var xhr = new XMLHttpRequest();
          xhr.open('GET', url, true);
          xhr.onloadend = callback;
          xhr.send();
        }
      }

      function prefetchAssets() {
        var resources = [].concat(
          scripts.map(function(url) { return [url, 'script']; }),
          styles.map(function(url) { return [url, 'style']; }),
          fontPrefetchUrls.map(function(url) { return [url, 'font']; }),
          imgPrefetchUrls.map(function(url) { return [url, 'image']; })
        );
        var index = 0;
        function run() {
          var res = resources[index++];
          if (res) prefetch(res[0], res[1], next);
        }
        var next = (self.requestIdleCallback || setTimeout).bind(self, run);
        next();
      }

      function onLoaded() {
        try {
          if (parseFloat(navigator.connection.effectiveType) > 2 && !navigator.connection.saveData) {
            preconnectAssets();
            prefetchAssets();
          }
        } catch (e) {}
      }

      if (document.readyState === 'complete') {
        onLoaded();
      } else {
        addEventListener('load', onLoaded);
      }
    })();
  