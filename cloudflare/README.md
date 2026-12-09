# Cloudflare D1 integration (staging only)

Existing production: https://himart-kimhyun.onrender.com (Render static site; main branch).
This branch is not deployed to production.

1. In https://dash.cloudflare.com/ create a D1 database, e.g. himart-groupbuy, using the Workers Free plan. Execute cloudflare/schema.sql in its console.
2. Create a Worker, e.g. himart-groupbuy-api, paste cloudflare/worker.mjs, add a D1 binding named DB to the new database, deploy.
3. Verify GET /stats returns JSON with metrics and inventory arrays. Check the production Origin CORS header. Add rate limiting/bot protection as appropriate before production use; Origin checks alone are not authentication or proof of human clicks.
4. Set the api constant in shopping-list-v1.js to the actual HTTPS Worker URL (no trailing slash), bump script version in index.html, test in staging. Do not merge before verification.
5. Populate inventory only with verified available and total units from the store. No automatic decrement on inquiry; update inventory when confirmed sale/reservation or restock changes availability. Missing inventory is shown as 재고 수량 문의. No customer-specific fake quantities. If customer-specific inventory is required, add verified allocation records and authenticated access.
6. Test from two browsers with the same allowed origin: shared click counts increase across browsers after reload, inquiries are separately counted, verified stock remains unchanged on inquiries, unavailable API does not show invented values. Existing browser-local counters cannot be treated as global historical counts.
7. Merge into main, observe Render auto-deploy and verify public site. Configure ongoing inventory reconciliation and monitor Workers/D1 free limits.

No API token belongs in public GitHub files or browser JavaScript. 
