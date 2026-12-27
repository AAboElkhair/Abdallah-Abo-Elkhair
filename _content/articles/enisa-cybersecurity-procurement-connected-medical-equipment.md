---
title: Buying Connected Equipment? Put Cybersecurity in the Specification
date: 2026-12-27
description: ENISA updated its cybersecurity procurement guidelines for hospitals in July 2026. What equipment planners can carry into specifications and room data.
tags: Medical equipment planning, Procurement, Cybersecurity
image: images/cover-enisa-cybersecurity-procurement-connected-medical-equipment.webp
---
An imaging system is bought for image quality and lives for years on the hospital network. If security is first discussed at installation, the contract is already signed. The better moment is the specification.

## What changed

In July 2026 ENISA, the European Union Agency for Cybersecurity, published updated Procurement Guidelines for the Cybersecurity of Hospitals and Healthcare Providers. They build on the agency's 2020 version and follow the European Commission's action plan on healthcare cybersecurity. Medical devices are one of the procurement types covered, and one worked scenario is a hospital buying networked radiology equipment.

This is guidance. The document says it does not itself impose regulatory obligations, and binding duties come from laws such as national rules implementing the NIS2 Directive.

![Process graphic: Plan 6 measures, Source 6 measures, Manage 5 measures, plus 7 general measures](images/enisa-cybersecurity-procurement-connected-medical-equipment-phases.webp)

*The measures are grouped into three procurement phases plus general measures.*

## Plan: define it before the tender

The planning measures cover risks, legal requirements, supply chain policy, requirement definition and contract clauses. Two points matter early:

- Ask for the **MDS2** form, the manufacturer's disclosure of a medical device's security features.
- Require security updates across the product life cycle, with an end-of-life plan.

## Source: compare bidders on it

The sourcing measures move security into supplier selection and technical requirements, including secure remote maintenance and transparency about third-party software and firmware.

![Table graphic mapping six procurement asks to the ENISA measure and the planning document that can carry it](images/enisa-cybersecurity-procurement-connected-medical-equipment-asks.webp)

*The measure references are from ENISA. The "carry it in" column is a suggestion.*

## The network is a room requirement

Among the general measures, ENISA asks hospitals to keep medical device networks isolated or on dedicated segments, to replace suppliers' default credentials, and to control and log remote maintenance access, for example through a VPN with multi-factor authentication, using time-limited sessions rather than permanent accounts.

![Diagram: medical devices on a dedicated network segment, separated from general networks, with logged time-limited supplier access](images/enisa-cybersecurity-procurement-connected-medical-equipment-network.webp)

*A simplified picture. The real architecture belongs to the hospital's IT and security team.*

For planners this turns a "data outlet" into a few concrete questions. Which network segment does the device join? Does the supplier need remote access? Who approves it? Room data sheets can record the answers beside power and medical gases, so the IT design does not start from a guess.

## Manage: the work after handover

The last group covers vulnerability and patch management, maintenance, incident monitoring, improvement, and secure disposal. ENISA expects an up-to-date inventory of assets, including new purchases, and patient data sanitised from decommissioned devices. An equipment register that already records software, network identity and support dates gives this work a starting point.

## What to do on your next package

1. Mark every item that connects to a network or stores patient data.
2. Add a security schedule to those specifications, agreed with IT and biomedical engineering.
3. Ask for the MDS2 and the stated security support period with the bid.
4. Record network and remote access needs in the room and equipment data.
5. Hand the information over to the asset register, not to a folder of PDFs.

## Takeaway

Cybersecurity is now a procurement question, not only an IT one. Planners cannot design the network alone, but they can make sure the right questions reach suppliers while the answers can still change the choice.

## Sources

- [ENISA: Procurement guidelines for the cybersecurity of hospitals and healthcare providers, July 2026](https://www.enisa.europa.eu/sites/default/files/2026-07/Procurement%20guidelines%20for%20the%20cybersecurity%20of%20hospitals%20and%20healthcare%20providers.pdf)
- [HealthManagement.org: Cybersecurity embedded across healthcare procurement](https://healthmanagement.org/c/hospital/news/cybersecurity-embedded-across-healthcare-procurement)
- [sbomify: ENISA healthcare procurement guidelines](https://sbomify.com/2026/07/23/enisa-healthcare-procurement-guidelines/)
