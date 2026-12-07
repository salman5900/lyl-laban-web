# Showcase MVP Without Online Cart or Backend

**Status:** accepted

Lyl Laban's MVP displays menu prices (`₹299–₹410`) across **Dessert Series**, **Signature Treats**, and preview **Juices**, yet deliberately excludes an online shopping cart, checkout, payment gateway, and backend API. All visitor conversion routes through **Inquiry Handoff** (direct WhatsApp pre-filled order/inquiry links, mailto links, and a client-side validated contact form), while all editable store addresses, hours, phone/WhatsApp details, and delivery platform URLs live in a single `src/data/brand.ts` configuration module so the brand showcase can ship statically on Vercel and later wire into a live ordering backend without redesigning the storefront.
