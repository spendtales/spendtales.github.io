---
title: "Cloud Infrastructure (IaaS & PaaS)"
unspsc: "81112500"
spendType: "Indirect"
kraljic: "Strategic / Bottleneck"
hook: "You don't buy servers anymore—you rent electricity for code, billed by the millisecond, where 30% of your spend quietly vanishes into idle capacity."
shouldCost:
  - label: "Data Center Hardware & Depreciation"
    percent: 38
  - label: "Power, Cooling & Fiber Network"
    percent: 22
  - label: "R&D and Platform Engineering"
    percent: 18
  - label: "Supplier Operating Margin"
    percent: 22
vendors:
  - name: "Amazon Web Services (AWS)"
    tier: "Tier 1 Hyperscaler"
    hq: "Seattle, USA"
    edge: "Broadest service catalog and deepest global availability zones; ideal for cloud-native engineering teams."
  - name: "Microsoft Azure"
    tier: "Tier 1 Hyperscaler"
    hq: "Redmond, USA"
    edge: "Unmatched enterprise bundling if your organization already runs Microsoft 365, Active Directory, and SQL Server."
  - name: "Google Cloud Platform (GCP)"
    tier: "Tier 1 Hyperscaler"
    hq: "Mountain View, USA"
    edge: "Market leader in data analytics (BigQuery), Kubernetes, and competitive AI/GPU workload discounting."
  - name: "Oracle Cloud Infrastructure (OCI)"
    tier: "Enterprise Challenger"
    hq: "Austin, USA"
    edge: "Aggressive price-performance for Oracle database workloads and low data-egress fees."
---

## Act I: What You Are Actually Buying
Cloud Infrastructure replaces physical corporate data centers with on-demand compute, storage, and networking. While engineering teams love the agility of spinning up servers in seconds, procurement teams face a classic utility trap: **decentralized buying with centralized billing**.

## Act II: How Pricing Really Works
Cloud pricing operates across three distinct commitment tiers:
* **On-Demand (Pay-As-You-Go):** Maximum flexibility, highest unit price (the "rack rate").
* **Reserved Instances / Savings Plans:** 1-to-3-year spend commitments in exchange for **30% to 60% discounts**.
* **Enterprise Discount Program (EDP):** Multi-year, multi-million-dollar spend commitments negotiated directly with the hyperscaler's enterprise desk.

## Act III: Where Buyers Get Burned (Red Flags)
* **Data Egress Fees:** Moving data *into* the cloud is free; pulling data *out* to another vendor or on-premise system carries steep per-GB penalties that create vendor lock-in.
* **The "Shelfware" Commit Trap:** Signing a $5M annual commit without FinOps governance leads to panicked year-end marketplace spending just to burn unused credits.

## Act IV: Negotiation Levers & Key SLAs
* **Leverage Multi-Cloud Credibility:** Even if 80% of workloads stay on one provider, benchmarking an RFP against a secondary hyperscaler unlocks an extra 8%–15% EDP discount.
* **Negotiate Egress Waivers & Migration Credits:** Always demand funded professional services credits to offset switching costs.
* **Core SLAs:** Monthly Uptime Percentage (99.95%+ for multi-AZ), Credit Service Remedies, and SOC 2 Type II / ISO 27001 compliance.
