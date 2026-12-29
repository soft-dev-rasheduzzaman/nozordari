# Nozordari: one website for five critical shop problems
Nozordari (নজরদারি, "keeping watch") shows a small business owner what needs action today.

**Live demo:** https://nozordari.vercel.app/

## 1. Who faces each problem, and why is it critical?
- **Late payments:** wholesalers and shops selling on credit. Without cash they struggle to pay rent, salaries and suppliers.
- **Stock running out:** retailers. An empty shelf loses the sale and can lose the customer.
- **Prices not covering costs:** small makers and sellers. They can sell a lot and still lose money.
- **Forgotten leads:** owners and sales staff. A buyer nobody calls buys elsewhere.
- **Missed complaints:** any business receiving many messages. An ignored customer may not return.

## 2. How the website solves each problem
- **Invoices:** flags unpaid invoices past their due date, totals what is owed, and prepares WhatsApp reminders. The Invoice report filters and exports a styled Excel file.
- **Stock:** reorder point = daily sales × delivery days + safety stock. Suggested order covers delivery plus 14 more days. Supports stock in, credit sales and a supplier order message.
- **Pricing:** price = cost ÷ (1 − margin); break-even units = fixed costs ÷ (price − cost), with a chart and expected profit or loss.
- **Leads:** records follow-up dates and highlights those due.
- **Complaints:** sorts messages into complaint, question or praise and replies automatically (demo). Complaints stay open until a person resolves them.

A Today dashboard with interactive charts and a chat assistant connect all five.

## 3. Stack, AI and tools
- Next.js, React, TypeScript, plain CSS, browser localStorage, Vercel.
- **Gemini API:** classifies messages, drafts replies and powers the chat assistant. Keyword and fixed rules take over if it is unavailable.
- **Claude (AI):** helped plan the project and wrote code and this README.
- Calculations are normal code, not AI.

## 4. How to run and test
Run `npm install`, then `npm run dev`, and open http://localhost:3000. For Gemini, copy `.env.example` to `.env.local` and fill in both values.

Click **Reset demo** first. One example per problem:
| Problem | Steps | Expected |
|---|---|---|
| Cash flow | Open Invoices | Owed ৳12,000, all overdue |
| Inventory | Open Stock | Notebooks: 8 left, Reorder, order 32 |
| Pricing | Cost 50, margin 50, fixed 10000, units 99 | Price ৳100, break-even 200, loss ৳5,050 |
| Leads | Open Leads | Lead A and Lead B are due |
| Complaints | Open Complaints and wait | Sample messages arrive; "My order arrived broken." is a complaint |

## 5. Limitations and next steps
- Data stays in one browser; there is no login or database.
- Incoming customer messages are **simulated**, up to four per page load. Replies are not delivered.
- Visitors cannot type their own message into the inbox.
- AI can be wrong, and keyword rules miss some complaints.
- API routes have no rate limit.

Next: database and login, WhatsApp Business connection, sales history for demand forecasting, rate limiting.

## Credits
Next.js, React, ExcelJS (Excel export), Poppins (Google Fonts), Google Gemini API. All demo data is fictional.
