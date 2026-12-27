# Step 00 — Readiness Check: NOTES

Student: Mehreen Asghar Ali (GitHub: Mehreen676)
Fork: https://github.com/Mehreen676/learn-ai-native-startup
Local clone: `D:\Bootcamps\learn-ai-native-startup` (branch `main`, clean working tree verified after cloning on 2026-12-25)

## The four founder checks

### A. Time — PASS
I have **10 hours per week** for the academy, including some daytime hours during customers' working day for interviews and conversations with real people.

### B. Accounts and money — PASS
- Laptop: yes.
- GitHub account: yes, Mehreen676.
- AI plans I already pay for: **Claude Pro** (my main coding agent) and **ChatGPT Go** (my own account, for a second opinion).
- Budget rule: Claude Pro and ChatGPT Go only. I will not spend on any other paid service. Everything else runs on free tiers or free substitutes, and where a step asks for something paid that I do not have, I will write down what I could not do and the honest substitute I used.
- Known limits of this budget, accepted honestly: model API calls on a free API provider with its daily limit instead of paid API credit; Cloudflare and Neon on free tiers; WhatsApp free test number only; `workers.dev` address instead of a custom domain until the company earns; privacy filter on my own computer instead of a paid container; manual evals through my paid chat plans instead of paid API eval runs; Stripe in test mode only; the PCSF-F exam fee is not announced yet, so booking is deferred until it is published.

### C. Venture — PASS
I will build **Ledger Desk first, then switch to my own domain**. Ledger Desk keeps the accounting books for small businesses and retailers, closes them every month, and charges a monthly fee per business. After Part I, I will do the Domain Switch to my own domain and client problem.

### D. Partner and expert — PASS with a gap stated honestly
I am the builder, working solo. I do not have an accountant yet. For now an AI expert helps me learn the domain, and I am still looking for a real qualified accountant. No personal details of any partner or expert are recorded here.

## Toolkit decision

I did **not** take the seven toolkit test-out tests. I will do **Toolkit Steps 1–6** and start at **Step 1** after Step 00 is closed.

## Academy skills self-test

Run on 2026-12-27 in a local Claude Code session on this fork, on Windows. Neither self-test passed, and the failures are Windows bugs in the academy skill scripts, not in my work; no academy file was edited.

- `work-checker`: 47 of 51 tests passed. The four failures are path checks that build Windows backslash paths where the tests expect forward slashes, and a typecheck launch that starts `npm` in a way that fails on Windows.
- `practice-questions`: crashed with `FileNotFoundError` before printing results. Its answer-file check recognises `/work/` with forward slashes, which does not match Windows paths, so a generated mock's answers go to the wrong folder.

Until the scripts are fixed, I will double-check by hand anything work-checker says about missing files, keys in `.dev.vars`, or typecheck and test results, instead of trusting those reports.

## Reflection

1. What I learned: I learned both the founder checks and the Ledger Desk route.
2. What was hard and how I got past it: understanding the budget and where money would be spent was hard. I got past it by listing each cost step by step and setting a clear budget: Claude Pro and ChatGPT Go only, free routes everywhere else, honestly disclosed.
3. What I will learn next on my own: Ledger Desk bookkeeping — how small businesses keep their accounts and close the month.

In my own words: "Step 00 se samajh aya ke pehle Ledger Desk se shuru karna hai, Toolkit 1–6 pehle karne hain, aur jo cheez paas na ho us ka free substitute sach likh kar use kar sakte hain, us ke numbers nahi katte."

## Progress tracker

Tick each class when its steps are tagged and pushed, and fill in what the class cost (model credit, domain, plans; $0 on the free route).

| Class | Steps | Done | Cost |
| --- | --- | --- | --- |
| 1. Get set up: your founder workspace | 00, 01 |  |  |
| 2. How AI Workers work, and code you can direct | 02, 03 |  |  |
| 3. Agent Skills and the cloud in an afternoon | 04, 05 |  |  |
| 4. Measure an AI Worker | 06 |  |  |
| 5. Choose your vertical and your founding pair | 07, 08 |  |  |
| 6. A problem you can test, and the market around it | 09, 10 |  |  |
| 7. Plan discovery, then talk to real people | 11, 12 |  |  |
| 8. Price it before you build, and the prototype as a prop | 13, 14 |  |  |
| 9. The Idea gate | 15 |  |  |
| 10. Choose the foundation and draw the first slice | 16, 17 |  |  |
| 11. Build the durable worker | 18 |  |  |
| 12. Workflows execute, and the customer door | 19, 20 |  |  |
| 13. Your product as an MCP connector | 21 |  |  |
| 14. Your first MCP App, and long work in the chat | 22, 23 |  |  |
| 15. A security review before any user | 24 |  |  |
| 16. Measure before launch, then first users | 25, 26 |  |  |
| 17. The PMF verdict | 27 |  |  |
| 18. Pay down the debt, and the worker platform | 28, 29 |  |  |
| 19. Tenant walls, deletion, personal data, and search by meaning | 30, 31, 32 |  |  |
| 20. Compliance as product work, and every client, every release | 33, 34 |  |  |
| 21. Production ready | 35 |  |  |
| 22. Know your numbers, and get paid | 36, 37 |  |  |
| 23. Generative UI, and Skills over MCP | 38, 39 |  |  |
| 24. Plugins and the directories, and a repeatable channel | 40, 41 |  |  |
| 25. The founder operating system, and the Launch gate | 42 |  |  |
| 26. The worker that learns | 43, 44 |  |  |
| 27. Your moat | 45 |  |  |
| 28. The company runs on workers, and enterprise ready | 46, 47 |  |  |
| 29. Build go-to-market, and the financial model | 48, 49 |  |  |
| 30. The company story, and Demo Day | 50, 51 |  |  |
| 31. Get ready for PCSF-F | 52, 53, 54 |  |  |
