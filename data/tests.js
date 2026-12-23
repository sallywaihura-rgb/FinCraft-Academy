window.TESTS = [
  {
    id: "quiz-t1",
    title: "Tier 1 Capstone Exam: Money Mechanics, Advanced VLOOKUP & Bank Reconciliations",
    tierId: "tier-1",
    passPct: 80,
    questions: [
      {
        q: "A company reports $120,000 net profit on its Income Statement, yet its bank balance dropped by $30,000. Which Cash Conversion Cycle issue most likely explains this?",
        options: [
          "DPO (Days Payable Outstanding) increased to 90 days.",
          "DSO (Days Sales Outstanding) and DIO (Inventory) spiked—cash is trapped in unpaid invoices and warehouse stock.",
          "The company received customer prepayments.",
          "Depreciation expense was too high."
        ],
        answer: 1,
        explanation: "High DSO (customers haven't paid) and high DIO (cash sitting on shelves as stock) consume cash even when accounting profit is positive."
      },
      {
        q: "Which Excel formula cleanly handles missing keys in a VLOOKUP and dynamically finds the column without breaking if columns are inserted?",
        options: [
          "=VLOOKUP(A2, Master!A:F, 4, TRUE)",
          "=IFERROR(VLOOKUP($A2, Master!$A$2:$F$500, MATCH(B$1, Master!$A$1:$F$1, 0), FALSE), \"MISSING\")",
          "=VLOOKUP(A2, Master!A:F, 4, 1)",
          "=TRIM(VLOOKUP(A2, Master!A:F, 0, FALSE))"
        ],
        answer: 1,
        explanation: "MATCH(B$1, Master!$A$1:$F$1, 0) dynamically locates the column number by header name, FALSE enforces exact match, and IFERROR catches #N/A."
      },
      {
        q: "When should you ever use TRUE (approximate match) in VLOOKUP?",
        options: [
          "When looking up Vendor IDs or SKU numbers.",
          "When matching messy text names.",
          "Only on sorted ascending range tables, such as Kenyan PAYE tax bands or volume discount tiers.",
          "Never under any circumstances."
        ],
        answer: 2,
        explanation: "Approximate match (TRUE) requires the first column to be sorted ascending and is specifically used for tiered brackets like PAYE tax bands."
      },
      {
        q: "In a Bank Reconciliation, a customer paid $4,500 by EFT directly into the bank on the 30th, but it has not been recorded in the GL Cash Book yet. What do you do?",
        options: [
          "Subtract $4,500 from the Bank Statement balance.",
          "Add $4,500 to the GL Cash Book (post Dr Bank / Cr Accounts Receivable).",
          "Ignore it until next month.",
          "Add $4,500 to Outstanding Checks."
        ],
        answer: 1,
        explanation: "The bank already has the cash; the GL is behind. You adjust the GL Cash Book by recording the receipt."
      },
      {
        q: "Why does VLOOKUP often return #N/A on ERP exports from SAP or Sage even when two SKU codes look identical?",
        options: [
          "Excel limits VLOOKUP to 100 rows.",
          "Trailing spaces, non-printing characters, or numbers stored as text.",
          "VLOOKUP only works on Monday.",
          "The sheet is not sorted alphabetically."
        ],
        answer: 1,
        explanation: "ERP exports frequently contain trailing spaces or text-formatted numbers. Wrapping keys in TRIM(CLEAN()) or VALUE() fixes this."
      }
    ]
  },
  {
    id: "quiz-t2",
    title: "Tier 2 Capstone Exam: Two-System Inventory (Sage vs. SAP), Automation, Grants & US vs. Kenya Tax",
    tierId: "tier-2",
    passPct: 80,
    questions: [
      {
        q: "SAP Inventory shows 1,000 units ($50,000) received via MIGO on Dec 30, while Sage Accounting GL shows $0 for that PO because AP has not entered the vendor bill yet. What is this variance?",
        options: [
          "Unit of Measure (UoM) mismatch.",
          "GRNI (Goods Received Not Invoiced).",
          "Theft in the warehouse.",
          "Direct manual journal in Sage."
        ],
        answer: 1,
        explanation: "When SAP records a Goods Receipt (MIGO) before Sage AP posts the supplier invoice, it creates a Goods Received Not Invoiced (GRNI) timing/accrual gap."
      },
      {
        q: "Which internal control BEST prevents Sage Inventory GL from drifting out of sync with SAP Inventory due to ad-hoc accounting entries?",
        options: [
          "Allow everyone in Finance to post manual journals to the Inventory Control Account.",
          "Lock the Sage Inventory Control Account from manual journals so only automated SAP interface batches (or Controller-approved adjustments) can post to it.",
          "Stop doing physical cycle counts.",
          "Use VLOOKUP with approximate match."
        ],
        answer: 1,
        explanation: "Locking the GL control account against unapproved manual journals ensures the GL strictly reflects sub-ledger movements."
      },
      {
        q: "In Kenya (KRA), what happens if a company claims a business expense or input VAT without a valid eTIMS invoice?",
        options: [
          "KRA gives a 5% discount.",
          "The expense is generally disallowed for Corporate Income Tax deduction and input VAT cannot be claimed.",
          "It is automatically converted to a W-2.",
          "Nothing happens."
        ],
        answer: 1,
        explanation: "Under KRA eTIMS rules, valid electronic tax invoices are mandatory to support deductible business expenses and input VAT claims."
      },
      {
        q: "How do Kenyan PAYE and US FICA compare?",
        options: [
          "Kenya PAYE uses progressive bands (10%–35%) with KShs 2,400/mo personal relief (due 9th); US FICA is 7.65% employee + 7.65% employer (Social Security + Medicare).",
          "US FICA is 30% flat.",
          "Kenya has no payroll deductions.",
          "Both systems use Form 1099-NEC for employees."
        ],
        answer: 0,
        explanation: "KRA PAYE is progressive (10% to 35%) due by the 9th of the next month, while US FICA splits 7.65% employee / 7.65% employer (6.2% SS + 1.45% Medicare)."
      },
      {
        q: "Under US 2 CFR Part 200 (Grants Accounting), what are the 4 pillars a cost must meet to avoid becoming a Disallowed Cost?",
        options: [
          "Fast, Cheap, Easy, Optional",
          "Allowable, Allocable, Reasonable, Consistently Treated",
          "Budgeted, Approved, Taxed, Capitalized",
          "Cash, Accrual, FIFO, LIFO"
        ],
        answer: 1,
        explanation: "2 CFR §200.403 requires grant costs to be Allowable, Allocable, Reasonable, and Consistently Treated."
      }
    ]
  },
  {
    id: "quiz-t3",
    title: "Tier 3 Capstone Exam: Power BI, QuickBooks/Sage/Odoo/SAP Implementation & Executive Controls",
    tierId: "tier-3",
    passPct: 80,
    questions: [
      {
        q: "When building a financial model in Power BI, what is the recommended data architecture?",
        options: [
          "One giant flat Excel table with 80 columns.",
          "A Star Schema separating Fact_GL (transactions) from Dimension tables (Dim_COA, Dim_Date, Dim_CostCenter).",
          "Hundreds of unconnected CSVs.",
          "Hardcoding numbers into text boxes."
        ],
        answer: 1,
        explanation: "A Star Schema (Fact table + Dimension tables) makes DAX measures fast, accurate, and scalable."
      },
      {
        q: "During an ERP/Accounting implementation (QuickBooks, Sage, Odoo, or SAP), how should you handle Departments, Locations, and Grants?",
        options: [
          "Create 5,000 separate GL account codes for every department-grant combination.",
          "Keep the Chart of Accounts lean and use Dimensions / Classes / Analytic Accounts / Cost Centers.",
          "Put all expenses into one account called 'Miscellaneous'.",
          "Skip opening balance reconciliation."
        ],
        answer: 1,
        explanation: "Using Dimensions/Classes/Cost Centers keeps the Chart of Accounts clean while allowing multi-dimensional reporting in Power BI."
      },
      {
        q: "Which ERP/accounting system in our stack natively bundles Accounting, Inventory, CRM, and Manufacturing in a single PostgreSQL database?",
        options: [
          "QuickBooks Online",
          "Odoo",
          "Excel 2010",
          "Notepad"
        ],
        answer: 1,
        explanation: "Odoo is a modular open-core ERP built on PostgreSQL, uniting Accounting, Inventory, Manufacturing, and CRM in one database."
      },
      {
        q: "A department head asks you to pay an urgent $9,900 invoice without a PO (your approval threshold is $10,000), and you notice another $9,900 invoice to the same vendor yesterday. What is this red flag?",
        options: [
          "Normal seasonal volume.",
          "Split-invoicing to bypass approval controls (fraud/control override indicator).",
          "A Power Query refresh error.",
          "GRNI timing difference."
        ],
        answer: 1,
        explanation: "Splitting an invoice into chunks just below the approval threshold ($10,000) is a classic control-circumvention red flag."
      }
    ]
  }
];
