window.CURRICULUM = [
  {
    tierId: "tier-1",
    tierName: "Tier 1: Basics — Foundations, Money Mechanics & Core Excel",
    badgeClass: "tier-1",
    description: "Build unshakeable intuition for how money moves through a business, master core accounting statements, and turn Excel VLOOKUP from a fragile formula into a reliable weapon.",
    modules: [
      {
        id: "t1-m1",
        title: "1.1 How Money Actually Works in Business",
        duration: "45 min",
        moneyLens: "Profit is an opinion; Cash is a fact. Every accounting entry, Excel formula, and reconciliation exists to answer one question: Where is the money, is it real, and how fast is it moving?",
        sections: [
          {
            heading: "The Cash Conversion Cycle (CCC)",
            html: `
              <p>A business can show huge profit on the Income Statement and still go bankrupt because it ran out of cash. Understanding the <strong>Cash Conversion Cycle</strong> makes every accounting task meaningful:</p>
              <ul>
                <li><strong>DIO (Days Inventory Outstanding):</strong> How many days cash is trapped sitting on warehouse shelves as stock.</li>
                <li><strong>DSO (Days Sales Outstanding):</strong> How many days it takes to collect cash after issuing an invoice.</li>
                <li><strong>DPO (Days Payable Outstanding):</strong> How many days you hold onto your cash before paying suppliers.</li>
              </ul>
              <div class="formula-box"><code>CCC = DIO + DSO - DPO</code></div>
              <p><strong>Why this matters to you as an accountant:</strong> When you speed up AR reconciliations, DSO drops and cash hits the bank faster. When you catch dead or ghost inventory in SAP/Sage, you stop tying up cash in stock that isn't moving.</p>
            `
          },
          {
            heading: "How Every Journal Entry Touches Money",
            html: `
              <table class="data-table">
                <thead><tr><th>Transaction</th><th>Accounting Entry</th><th>Money Reality</th></tr></thead>
                <tbody>
                  <tr><td>Buy Inventory on Credit</td><td>Dr Inventory / Cr Accounts Payable</td><td>No cash left yet, but a future cash outflow is locked in.</td></tr>
                  <tr><td>Sell Goods on Credit</td><td>Dr Accounts Receivable / Cr Revenue (+ COGS)</td><td>Paper profit created, <strong>zero cash</strong> in bank until collected.</td></tr>
                  <tr><td>Customer Pays Invoice</td><td>Dr Bank / Cr Accounts Receivable</td><td>Real money arrives; working capital converts to liquidity.</td></tr>
                  <tr><td>Write Off Obsolete Stock</td><td>Dr Inventory Loss / Cr Inventory</td><td>Cash was already lost when you bought the wrong stock; now the books admit it.</td></tr>
                </tbody>
              </table>
            `
          }
        ]
      },
      {
        id: "t1-m2",
        title: "1.2 Excel Data Hygiene & Advanced VLOOKUP Mastery",
        duration: "90 min",
        moneyLens: "A broken VLOOKUP that returns #N/A or pulls the wrong vendor price can cause duplicate payments, misstated inventory valuations, or wrong tax filings. Clean lookups protect cash.",
        sections: [
          {
            heading: "Step 1: Fix Dirty Data Before You Lookup",
            html: `
              <p>90% of VLOOKUP failures happen because keys look identical to your eyes but differ to Excel (trailing spaces, numbers stored as text, or hidden line breaks from ERP exports like SAP/Sage).</p>
              <div class="formula-box"><code>=TRIM(CLEAN(A2))</code></div>
              <div class="formula-box"><code>=VALUE(TRIM(A2))  /* Converts text-numbers like "00145" to numeric 145 */</code></div>
            `
          },
          {
            heading: "Step 2: Advanced VLOOKUP Patterns",
            html: `
              <p>Never hardcode column index numbers like <code>3</code> if columns might be inserted. Combine <code>VLOOKUP</code> with <code>MATCH</code> and <code>IFERROR</code>:</p>
              <div class="formula-box"><code>=IFERROR(VLOOKUP($A2, VendorMaster!$A$2:$F$500, MATCH(B$1, VendorMaster!$A$1:$F$1, 0), FALSE), "MISSING IN MASTER")</code></div>
              <ul>
                <li><strong>Exact Match (<code>FALSE</code> or <code>0</code>):</strong> Always use <code>FALSE</code> for IDs, SKUs, invoice numbers, and GL codes.</li>
                <li><strong>Approximate Match (<code>TRUE</code> or <code>1</code>):</strong> Only use on sorted ascending tables—such as <strong>Kenyan PAYE tax bands</strong> or volume discount tiers!</li>
                <li><strong>Two-Way Lookup:</strong> <code>VLOOKUP</code> finds the row (SKU), <code>MATCH</code> finds the column (Warehouse or Month).</li>
                <li><strong>Composite Key Lookup:</strong> Need to match on <em>Vendor + Invoice #</em>? Create a helper column <code>=A2&"|"&B2</code> in both tables to eliminate false duplicate matches.</li>
              </ul>
            `
          },
          {
            heading: "Step 3: Graduating to INDEX/MATCH & XLOOKUP",
            html: `
              <p><code>VLOOKUP</code> cannot look to the left and breaks if you insert a column without <code>MATCH</code>. Modern accountants use <code>XLOOKUP</code> (Excel 365/2021) or <code>INDEX/MATCH</code>:</p>
              <div class="formula-box"><code>=XLOOKUP($A2, SAP_Export!$B$2:$B$1000, SAP_Export!$E$2:$E$1000, "Not in SAP", 0)</code></div>
              <div class="formula-box"><code>=INDEX(SAP_Export!$E$2:$E$1000, MATCH($A2, SAP_Export!$B$2:$B$1000, 0))</code></div>
            `
          }
        ]
      },
      {
        id: "t1-m3",
        title: "1.3 Core Accounting Statements & Basic Bank Reconciliations",
        duration: "60 min",
        moneyLens: "Your Bank Reconciliation is your first line of defense against fraud, bank fee leakage, and unrecorded customer receipts.",
        sections: [
          {
            heading: "The 3-Statement Connection",
            html: `
              <ul>
                <li><strong>Income Statement (P&amp;L):</strong> Performance over a period (Revenue - Expenses = Net Income).</li>
                <li><strong>Balance Sheet:</strong> Financial position at a point in time (Assets = Liabilities + Equity).</li>
                <li><strong>Cash Flow Statement:</strong> Bridges Net Income to actual Cash (Operating, Investing, Financing).</li>
              </ul>
            `
          },
          {
            heading: "Bank Reconciliation Standard Workflow & Worked Example",
            html: `
              <ol>
                <li>Start with <strong>Bank Statement Ending Balance</strong> and <strong>GL Cash Book Ending Balance</strong>.</li>
                <li>Add <strong>Deposits in Transit</strong> (recorded in GL, not yet cleared bank—including M-Pesa/card settlement lags) to Bank Balance.</li>
                <li>Subtract <strong>Outstanding Checks / Unpresented Payments</strong> from Bank Balance.</li>
                <li>Adjust GL Balance for <strong>Bank Charges, Interest, Direct Debits, &amp; Dishonored/Bounced Checks</strong>.</li>
                <li><strong>Golden Rule:</strong> Adjusted Bank Balance MUST equal Adjusted GL Balance to the exact cent.</li>
              </ol>
              <table class="data-table">
                <thead><tr><th>Bank Side</th><th>Amount ($)</th><th>GL Cash Book Side</th><th>Amount ($)</th></tr></thead>
                <tbody>
                  <tr><td>Bank Statement Ending Balance</td><td>48,200</td><td>GL Cash Book Ending Balance</td><td>51,150</td></tr>
                  <tr><td>(+) Deposits in Transit (Nov 30)</td><td>6,500</td><td>(-) Unrecorded Bank Charges</td><td>(150)</td></tr>
                  <tr><td>(-) Unpresented Checks (#401, #405)</td><td>(2,400)</td><td>(+) Customer Direct EFT Receipt</td><td>2,800</td></tr>
                  <tr><td></td><td></td><td>(-) Dishonored Customer Check (NSF)</td><td>(1,500)</td></tr>
                  <tr><td><strong>Adjusted Bank Balance</strong></td><td><strong>52,300</strong></td><td><strong>Adjusted GL Balance</strong></td><td><strong>52,300</strong></td></tr>
                </tbody>
              </table>
              <p><strong>Automate Matching in Excel:</strong> Combine Date + Amount or Reference Number as a key, then use <code>XLOOKUP</code> or <code>COUNTIF</code> to spot unmatched lines and duplicate bank fees in seconds:</p>
              <div class="formula-box"><code>=IF(COUNTIF(Bank!$D$2:$D$500, GL!D2)=0, "UNMATCHED IN BANK", "MATCHED")</code></div>
              <div class="formula-box"><code>=IF(COUNTIFS($B$2:$B$500, B2, $C$2:$C$500, C2)&gt;1, "POSSIBLE DUPLICATE", "OK")</code></div>
            `
          }
        ]
      },
      {
        id: "t1-m4",
        title: "1.4 Workplace Navigation Basics for Accountants",
        duration: "35 min",
        moneyLens: "Technical brilliance without communication gets ignored. Knowing how Finance connects to Operations, Sales, and Procurement makes you indispensable.",
        sections: [
          {
            heading: "Understanding the Finance Ecosystem",
            html: `
              <p>Accountants rarely create the mess—other departments create operational events, and Finance records the financial truth:</p>
              <ul>
                <li><strong>Procurement &amp; Warehouse:</strong> Raise POs and receive stock (creates GRNI &amp; inventory risk).</li>
                <li><strong>Sales:</strong> Promises discounts/credit terms (impacts DSO &amp; bad debt).</li>
                <li><strong>HR:</strong> Changes salaries/headcount (impacts PAYE, NSSF, SHIF, FICA).</li>
              </ul>
              <p><strong>Rule #1:</strong> Build allies in the warehouse and procurement early—they are the ones who will help you solve inventory variances in 10 minutes instead of 10 days.</p>
            `
          }
        ]
      }
    ]
  },
  {
    tierId: "tier-2",
    tierName: "Tier 2: Intermediate — Two-System Reconciliations, Automation, Grants & Tax",
    badgeClass: "tier-2",
    description: "Master cross-system inventory reconciliations (Sage vs. SAP), automate workflows with Power Query, manage restricted Grants, and navigate US vs. Kenyan tax laws.",
    modules: [
      {
        id: "t2-m1",
        title: "2.1 Two-System Inventory Reconciliations (Sage Accounting vs. SAP Inventory) & Controls",
        duration: "120 min",
        moneyLens: "When SAP (Inventory) says you have $500,000 of stock and Sage (Accounting GL) says $545,000, that $45,000 gap is either unbilled liabilities, missing COGS, theft, or system sync failure—directly distorting profit and cash.",
        sections: [
          {
            heading: "Why Two-System Discrepancies Happen (SAP MM vs. Sage GL)",
            html: `
              <p>Running <strong>SAP</strong> for warehouse/inventory operations and <strong>Sage</strong> for financial accounting creates a classic dual-system gap. Every variance falls into one of six root causes:</p>
              <table class="data-table">
                <thead><tr><th>Root Cause</th><th>What Happened</th><th>Impact (SAP vs. Sage)</th><th>Investigation Step</th></tr></thead>
                <tbody>
                  <tr><td><strong>1. GRNI (Goods Received Not Invoiced)</strong></td><td>Warehouse posted Goods Receipt (MIGO) in SAP, but AP hasn't posted the supplier invoice in Sage.</td><td>SAP Inventory &gt; Sage GL Inventory</td><td>Pull SAP GR/IR clearing report; match PO# to Sage AP pending invoices.</td></tr>
                  <tr><td><strong>2. Cut-Off / Timing Differences</strong></td><td>Stock issued or received on the 31st in SAP, posted on the 1st in Sage (or vice versa).</td><td>Temporary month-end variance</td><td>Filter both exports by Posting Date vs. Document Date around month-end.</td></tr>
                  <tr><td><strong>3. Unit of Measure (UoM) Mismatches</strong></td><td>SAP tracks in <em>Cases (12 units)</em>; Sage invoice booked in <em>Single Units</em>.</td><td>Massive valuation spike/drop</td><td>Check Qty ratio (e.g., 12x or 100x) between SAP Material Master and Sage item.</td></tr>
                  <tr><td><strong>4. Costing Method Drift</strong></td><td>SAP uses Moving Average Price (MAP); Sage uses FIFO or standard cost, or freight wasn't capitalized in both.</td><td>Unit cost variance on identical Qty</td><td>Compare <code>Unit Cost = Value / Qty</code> per SKU using Excel <code>XLOOKUP</code>.</td></tr>
                  <tr><td><strong>5. Direct GL Manual Journals</strong></td><td>Someone posted a manual journal directly to Sage Inventory Control Account (e.g., 1400) bypassing SAP.</td><td>Sage GL &ne; SAP Sub-ledger</td><td>Filter Sage GL account 1400 for Source = "Manual Journal" (not interface batch).</td></tr>
                  <tr><td><strong>6. Unposted Stock Adjustments / Shrinkage</strong></td><td>Warehouse wrote off damaged/expired stock in SAP, but journal wasn't interfaced to Sage.</td><td>Sage GL overstated (Phantom Assets)</td><td>Reconcile SAP movement types (e.g., 551 scrapping) against Sage COGS/Write-offs.</td></tr>
                </tbody>
              </table>
            `
          },
          {
            heading: "Step-by-Step Reconciliation & Investigation Playbook",
            html: `
              <ol>
                <li><strong>Freeze Cut-Off:</strong> Export SAP MB5L / Stock Valuation Report and Sage Inventory GL Trial Balance at exact month-end cut-off.</li>
                <li><strong>Standardize Keys in Excel:</strong> Clean SKU codes with <code>TRIM(CLEAN())</code>.</li>
                <li><strong>Side-by-Side Comparison:</strong> Use <code>XLOOKUP</code> / <code>VLOOKUP</code> to pull Sage Qty &amp; Value next to SAP Qty &amp; Value for every SKU.</li>
                <li><strong>Isolate Variance Type:</strong>
                  <div class="formula-box"><code>=IF(SAP_Qty &lt;&gt; Sage_Qty, "QTY VARIANCE", IF(ABS(SAP_Val - Sage_Val) &gt; 1, "COST VARIANCE", "MATCHED"))</code></div>
                </li>
                <li><strong>Investigate &amp; Document:</strong> Attach PO, Goods Receipt Note (GRN), and Supplier Invoice to every open variance item. Clear GRNI monthly!</li>
              </ol>
            `
          },
          {
            heading: "Internal Controls to Put in Place",
            html: `
              <ul>
                <li><strong>Lock Direct GL Posting:</strong> Restrict Sage Inventory Control Account so <em>only</em> automated SAP batch/interface postings are allowed (no manual journals without Controller sign-off).</li>
                <li><strong>Mandatory 3-Way Match:</strong> PO (SAP) + GRN (SAP) + Supplier Invoice (Sage) must match on Qty and Price before payment release.</li>
                <li><strong>Monthly GRNI Aging Policy:</strong> Any GRNI older than 30 days triggers an automatic procurement &amp; AP escalation.</li>
                <li><strong>Cycle Counting:</strong> Weekly ABC physical counts (high-value A items counted monthly) reconciled to both SAP and Sage.</li>
              </ul>
            `
          }
        ]
      },
      {
        id: "t2-m2",
        title: "2.2 Data Analysis & Workflow Automation (Power Query, Macros & Power Automate)",
        duration: "90 min",
        moneyLens: "Every hour spent manually copying, pasting, and formatting CSVs is an hour stolen from analyzing cash flow, margins, and risk. Automation eliminates human copy-paste errors.",
        sections: [
          {
            heading: "Power Query: Your No-Code Automation Engine",
            html: `
              <p>If you clean the same bank statement, SAP export, or Sage trial balance every month, stop doing it manually. Use <strong>Data &rarr; Get Data (Power Query)</strong>:</p>
              <ul>
                <li><strong>Record Once, Refresh Forever:</strong> Remove blank rows, split columns, fix dates, and merge SAP + Sage tables by SKU. Next month, drop the new CSV in the folder and click <strong>Refresh All</strong>.</li>
                <li><strong>Zero Formula Bloat:</strong> Unlike 50,000 VLOOKUPs that crash Excel, Power Query processes hundreds of thousands of rows in seconds.</li>
              </ul>
            `
          },
          {
            heading: "Workflow Automation Stack for Accountants",
            html: `
              <ul>
                <li><strong>Excel Office Scripts / VBA Macros:</strong> Automate repetitive formatting, PDF report generation, and multi-sheet reconciliation pack exports.</li>
                <li><strong>Microsoft Power Automate:</strong> Auto-save emailed supplier invoices/eTIMS PDFs to SharePoint, route approvals over $1,000 in Teams, and send automated month-end close reminders.</li>
              </ul>
            `
          }
        ]
      },
      {
        id: "t2-m3",
        title: "2.3 Grants Accounting & Donor Compliance",
        duration: "75 min",
        moneyLens: "In Grants Accounting, spending money on the wrong line item—even for a good cause—creates 'Disallowed Costs' that your organization must repay out of its own unrestricted cash.",
        sections: [
          {
            heading: "Core Principles of Fund & Grants Accounting",
            html: `
              <ul>
                <li><strong>Restricted vs. Unrestricted Funds:</strong> Donor money is legally ring-fenced. You must track revenue, expenses, and cash balances <em>per grant/fund code</em>.</li>
                <li><strong>2 CFR Part 200 (US Uniform Guidance) Four Pillars of Cost:</strong> Every dollar charged to a grant must be:
                  <ol>
                    <li><strong>Allowable</strong> (permitted by grant agreement &amp; law)</li>
                    <li><strong>Allocable</strong> (benefits the specific grant proportionally)</li>
                    <li><strong>Reasonable</strong> (prudent person test—market price)</li>
                    <li><strong>Consistently Treated</strong> (direct vs. indirect rules applied uniformly)</li>
                  </ol>
                </li>
                <li><strong>Burn Rate &amp; Pipeline Tracking:</strong>
                  <div class="formula-box"><code>Monthly Burn Rate = Cumulative Actual Spend / Months Elapsed</code></div>
                  <div class="formula-box"><code>Budget Variance % = (Actual Spend - Prorated Budget) / Prorated Budget</code></div>
                </li>
                <li><strong>Indirect Cost Recovery (ICR / Overhead):</strong> Recovering shared admin/office costs (e.g., 10% de minimis or negotiated NICRA rate) so core operations don't subsidize donor programs.</li>
              </ul>
            `
          }
        ]
      },
      {
        id: "t2-m4",
        title: "2.4 US vs. Kenyan Tax Laws (Comparative Guide)",
        duration: "90 min",
        moneyLens: "Tax penalties and disallowed expenses destroy cash flow. Knowing both US (IRS) and Kenyan (KRA) rules makes you globally valuable.",
        sections: [
          {
            heading: "Side-by-Side Comparison: IRS (US) vs. KRA (Kenya)",
            html: `
              <table class="data-table">
                <thead><tr><th>Tax Area</th><th>Kenya (KRA / Income Tax Act Cap 470)</th><th>United States (IRS / IRC)</th></tr></thead>
                <tbody>
                  <tr>
                    <td><strong>Corporate Income Tax</strong></td>
                    <td><strong>30%</strong> (Resident) / <strong>37.5%</strong> (Non-Resident). Filed via iTax (Form IT2C) within 6 months of year-end.</td>
                    <td><strong>21%</strong> flat Federal rate (C-Corps) + varying State Corporate Taxes.</td>
                  </tr>
                  <tr>
                    <td><strong>Indirect Tax (VAT vs. Sales Tax)</strong></td>
                    <td><strong>VAT 16%</strong> standard rate (registration threshold KShs 5M/year). Due 20th of following month. <strong>eTIMS invoice mandatory</strong> for expense deductibility!</td>
                    <td>No Federal sales tax. <strong>State &amp; Local Sales Tax</strong> based on economic/physical nexus rules.</td>
                  </tr>
                  <tr>
                    <td><strong>Payroll &amp; Statutory Deductions</strong></td>
                    <td><strong>PAYE</strong> progressive bands (10%, 25%, 30%, 32.5%, 35%; Personal Relief KShs 2,400/mo) due 9th of next month. Plus <strong>NSSF, SHIF, &amp; Affordable Housing Levy</strong>.</td>
                    <td>Federal + State Income Tax withholding. <strong>FICA: 7.65% employee + 7.65% employer</strong> (6.2% Social Security up to wage cap + 1.45% Medicare; +0.9% over $200k).</td>
                  </tr>
                  <tr>
                    <td><strong>Contractors &amp; Withholding Tax</strong></td>
                    <td><strong>WHT</strong> deducted at source (e.g., 5% resident professional fees &ge; KShs 24k/mo; 20% non-resident) and remitted within <strong>5 working days</strong>.</td>
                    <td><strong>W-2</strong> for employees; <strong>1099-NEC</strong> for independent contractors (no FICA withheld by payer; contractor pays Self-Employment tax).</td>
                  </tr>
                </tbody>
              </table>
            `
          }
        ]
      },
      {
        id: "t2-m5",
        title: "2.5 Intermediate Office Politics: Saying 'No' & Protecting Yourself",
        duration: "40 min",
        moneyLens: "Bad office politics forces accountants to approve unbudgeted spend or skip controls. Good politics protects the company's money while keeping your reputation intact.",
        sections: [
          {
            heading: "How to Say 'No' Without Becoming the Enemy",
            html: `
              <ul>
                <li><strong>Blame the Policy/Budget, Not the Person:</strong> Say <em>"Our approved Q3 budget doesn't have room for this, so here are two options to fund it..."</em> instead of <em>"You can't spend that."</em></li>
                <li><strong>The Paper Trail Rule:</strong> If a senior executive overrides a control (like bypassing a PO or paying without eTIMS/W-9), politely email: <em>"Per our discussion, I am processing X under your executive approval. Please reply 'Approved' for audit documentation."</em></li>
                <li><strong>Never Surprise Your Boss:</strong> Flag cash shortfalls, tax penalties, or inventory variances early with a proposed solution.</li>
              </ul>
            `
          }
        ]
      }
    ]
  },
  {
    tierId: "tier-3",
    tierName: "Tier 3: Advanced — Power BI, Software Implementation (QB/Sage/Odoo/SAP) & Leadership",
    badgeClass: "tier-3",
    description: "Connect accounting systems to Power BI, lead end-to-end QuickBooks, Sage, Odoo, and SAP implementations, detect fraud, and operate at Controller level.",
    modules: [
      {
        id: "t3-m1",
        title: "3.1 Power BI for Accountants: Star Schema & Financial DAX",
        duration: "100 min",
        moneyLens: "Static PDFs arrive too late. Live Power BI dashboards let leadership see cash runway, margin erosion, and aging receivables in real time.",
        sections: [
          {
            heading: "The Accountant's Star Schema",
            html: `
              <p>Never load one giant flat Excel sheet into Power BI. Split your accounting data into:</p>
              <ul>
                <li><strong>Fact Table (<code>Fact_GL</code>):</strong> Transaction lines (Date, AccountCode, DeptID, GrantID, Debit, Credit, Amount).</li>
                <li><strong>Dimension Tables:</strong> <code>Dim_COA</code> (Account Name, Category, P&amp;L/BS Group), <code>Dim_Date</code> (Calendar), <code>Dim_CostCenter</code>.</li>
              </ul>
            `
          },
          {
            heading: "Essential Financial DAX Measures",
            html: `
              <div class="formula-box"><code>Total Revenue = CALCULATE(SUM(Fact_GL[Amount]), Dim_COA[Category] = "Revenue")</code></div>
              <div class="formula-box"><code>Gross Margin % = DIVIDE([Total Revenue] - [Total COGS], [Total Revenue], 0)</code></div>
              <div class="formula-box"><code>YTD Spend = TOTALYTD([Total Expenses], Dim_Date[Date])</code></div>
            `
          }
        ]
      },
      {
        id: "t3-m2",
        title: "3.2 Accounting Software & ERP Implementation (QuickBooks, Sage, Odoo, SAP)",
        duration: "120 min",
        moneyLens: "A poorly implemented ERP corrupts every financial report for years. Getting the Chart of Accounts, opening balances, and BI connectors right saves hundreds of thousands in cleanup costs.",
        sections: [
          {
            heading: "Software & ERP Comparison Matrix",
            html: `
              <table class="data-table">
                <thead><tr><th>Platform</th><th>Best Fit</th><th>Key Strength</th><th>Power BI Connection Pattern</th></tr></thead>
                <tbody>
                  <tr><td><strong>QuickBooks Online</strong></td><td>SMEs, Startups, Nonprofits</td><td>Fast setup, bank feeds, simple class/location tracking</td><td>QBO API / CData / scheduled CSV exports to SharePoint</td></tr>
                  <tr><td><strong>Sage (50 / Intacct / Evolution)</strong></td><td>Mid-market, Multi-entity</td><td>Strong GL controls, multi-currency, audit trails</td><td>ODBC/SQL (on-prem) or Intacct API / automated CSV</td></tr>
                  <tr><td><strong>Odoo</strong></td><td>Growing SMEs needing integrated ERP</td><td>Modular (Accounting + Inventory + CRM + Manufacturing in one DB)</td><td>Direct PostgreSQL read-replica or XML-RPC/JSON API</td></tr>
                  <tr><td><strong>SAP (B1 / S/4HANA)</strong></td><td>Enterprise, Complex Supply Chain</td><td>Deep inventory/MM, manufacturing, strict 3-way match</td><td>SAP HANA / OData / BW connector directly into Power BI</td></tr>
                </tbody>
              </table>
            `
          },
          {
            heading: "6-Phase Implementation Blueprint",
            html: `
              <ol>
                <li><strong>Discovery &amp; Process Mapping:</strong> Map Procure-to-Pay, Order-to-Cash, and Record-to-Report before touching software.</li>
                <li><strong>Chart of Accounts (COA) Architecture:</strong> Numbering convention (1000 Assets, 2000 Liabilities, 3000 Equity, 4000 Revenue, 5000 COGS, 6000 OpEx). Keep COA lean; use <em>Dimensions/Tags</em> for Departments, Grants, and Locations!</li>
                <li><strong>Data Migration &amp; Opening Balances:</strong> Clean vendor/customer/SKU masters first. Tie migrated Trial Balance + AR/AP/Inventory sub-ledgers to the penny.</li>
                <li><strong>User Acceptance Testing (UAT):</strong> Test real invoices, credit notes, eTIMS/tax codes, and SAP-to-Sage/Odoo inventory postings.</li>
                <li><strong>Parallel Run &amp; Cutover:</strong> Run old and new systems side-by-side for 1 month if high risk; lock old system at cutover.</li>
                <li><strong>BI Integration &amp; Training:</strong> Connect Power BI to the new GL and train operational staff.</li>
              </ol>
            `
          }
        ]
      },
      {
        id: "t3-m3",
        title: "3.3 Fraud Detection, Controls & Executive Office Politics",
        duration: "60 min",
        moneyLens: "At the senior level, your job is protecting enterprise value—detecting fraud before auditors do, and influencing the C-Suite with clear financial storytelling.",
        sections: [
          {
            heading: "Red Flags & Preventive Controls",
            html: `
              <ul>
                <li><strong>Segregation of Duties (SoD):</strong> The person who creates a vendor in QuickBooks/Sage/Odoo must NEVER be the person who approves the payment.</li>
                <li><strong>Duplicate &amp; Split-Invoice Detection:</strong> Use Excel/Power BI to flag invoices just below approval thresholds (e.g., $9,950 when limit is $10,000) or identical amounts to the same vendor within 7 days.</li>
              </ul>
            `
          },
          {
            heading: "Executive Presence & Leading Audits",
            html: `
              <ul>
                <li><strong>Lead with the Headline, Not the Spreadsheet:</strong> Executives want 3 things: <em>What happened, Why it matters to cash/profit, and What we are doing about it.</em></li>
                <li><strong>Audit Readiness:</strong> Maintain a monthly "PBC" (Prepared by Client) folder with signed reconciliations—auditors respect organized controllers and finish faster (saving audit fees).</li>
              </ul>
            `
          }
        ]
      }
    ]
  }
];
