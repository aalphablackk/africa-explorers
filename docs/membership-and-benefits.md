# Membership and Benefits

**Status:** Updated with the client's latest clarification. Items explicitly marked open must be confirmed before implementation.

## 1. Membership pricing

| Membership path | Fee |
|---|---:|
| Platform membership | ₦6,000 |
| Direct Platinum membership | ₦13,000 |
| Upgrade from Platform to Platinum | ₦10,000 additional |
| Total paid when joining Platform first and upgrading later | ₦16,000 |

The client confirmed that the higher upgrade total is intentional. It is designed to encourage direct Platinum registration. Direct Platinum registration costs ₦13,000, while a member who first joins at ₦6,000 and later upgrades pays another ₦10,000.

**Still to confirm:** whether membership fees are annual or one-time; renewal, expiry, grace-period and reactivation rules; and when benefits become active.

## 2. Platform membership

Every person must pay the applicable membership fee to join, including the founder.

The client describes Platform membership as including:
- Registration as an Africa Explorers Platform member.
- A membership/discount card.
- WhatsApp mobile updates.
- Ability to save towards and manage personal trips.

The client has confirmed that both Platform and Platinum members can save and manage their own trips. The exact profile features and whether every tier has the same savings dashboard still need product-level confirmation.

## 3. Platinum membership benefits

The client has described these additional Platinum benefits:
1. A card with discounts at participating retail outlets and service providers. The intended network was described as covering more than 10,000 outlets/providers; this coverage must be verified with the eventual provider.
2. Jolly Money: a monthly reward programme operating for 11 consecutive months. It starts one month after registration. The stated monthly amount ranges from a minimum of ₦100 to a maximum of ₦100,000. A monthly draw determines who wins the ultimate prize.
3. A state membership catalogue delivered to the member's doorstep for four consecutive quarters.
4. Access to a WhatsApp community with updates about state events, destinations, made-in-state products and discount locations across Nigeria.
5. A specialised savings/reward account for adventure savings, with Afrocentric souvenirs and arts as rewards.
6. A personalised webpage to monitor savings.

### Jolly Money — interpretation requiring one final rule
The client has confirmed the start date, 11-month duration, stated minimum/maximum monthly amounts and a monthly draw for the ultimate prize. It is not yet clear whether every eligible member receives a monthly amount within that range and the draw awards an additional ultimate prize, or whether the draw selects the recipient of the monthly award. Do not implement the draw, crediting or payout logic until the client defines eligibility, winner selection, funding, prize structure, payout method, missed-month treatment and tax/terms responsibilities.

## 4. Card provider status

The client is currently exploring Zenith Bank for providing and customising the cards but considers the quoted pricing high. The client is also considering using a dedicated card company.

- Every registered member receives a card after registering for Platform or Platinum membership.
- The final issuer/provider has not been selected.
- It remains to be confirmed whether the Platform card and Platinum card have different functionality, and whether the card is a payment/debit card, discount card, membership identity card or a combination.
- Do not claim card issuance or discount-network integration is operational until a provider and agreement are confirmed.

## 5. Benefits delivery and dependencies

| Benefit | Current status | What must be agreed |
|---|---|---|
| Member card | Every registered member should receive one | Issuer, card type, pricing, personalisation, fulfilment, replacement and API |
| Discount network | Intended benefit | Provider, merchant coverage, discount terms and verification |
| Jolly Money | 11 months; begins one month after registration; ₦100–₦100,000 range; monthly draw | Eligibility, precise draw/award model, funding, payout and records |
| Quarterly catalogue | Four consecutive quarters | Content owner, production, delivery schedule, address changes and fulfilment cost |
| WhatsApp updates/community | Described for members/Platinum | Consent, group privacy, moderation, provider and operating process |
| Savings rewards | Souvenirs and Afrocentric arts described | Milestones, inventory, funding, choice and delivery |
| Personal savings webpage | Described as a Platinum benefit | Whether Platform members receive a reduced version or no dashboard |

## 6. Implementation constraints

Do not represent a benefit as live until its accountable provider/owner, funding, eligibility rules, fulfilment process, support process and integration method are known. A frontend display is not evidence that a card, discount, reward or catalogue service is operational.
