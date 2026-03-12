---
title: "Chase Freedom Unlimited"
id: "chase-freedom-unlimited"

subtitle: "性价比最强的商旅入门卡，Hyatt 转点神卡。"

issuer: "Chase"
issuer_id: "chase"
network: "Visa"
image: "./chase-freedom-unlimited.jpeg"

application_status: "Open"
referral_url: "https://..."

tags: ["travel", "dining", "cashback"]
expert_score: 92


credit_score:
  label: "Excellent"
  min: 700

best_for:
  - "New to points"
  - "1+ hotel stay/year"
  - "Hyatt fan"

comparable_cards:
  - "chase-sapphire-reserve"

pros:
  - "点数估值极高（1.5–2.0 cpp）"
  - "每年 $50 酒店报销"
  - "Primary 租车主险"

cons:
  - "3x 不包含实体超市"
  - "受 Chase 5/24 规则限制"


fees:
  annual_fee: 95
  foreign_txn_fee: 0

apr:
  purchase_intro:
    rate: 0
    months: 15
  bt_intro:
    rate: 0
    months: 15
  regular:
    min: 21.49
    max: 28.49
    type: "variable"

welcome_offer:
  bonus: 60000
  currency: "points"
  spend_requirement:
    amount: 4000
    months: 3
  estimated_value: 750

rewards:
  currency: "points"

  point_value_cpp:
    min: 1.5
    max: 2.0

  earn:
    - multiplier: 5
      category: "travel"
      channel: "chase_travel"

      exclusions:
        - "third_party_portal"

      cap:
        amount: null
        period: null

      notes: "Booked through Chase Travel"

    - multiplier: 3
      category: "dining"

      exclusions: []
      cap:
        amount: null
        period: null

    - multiplier: 2
      category: "travel"

      exclusions: []
      cap:
        amount: null
        period: null

    - multiplier: 1
      category: "other"

      exclusions: []
      cap:
        amount: null
        period: null

perks:
  credits:
    - type: "hotel_credit"
      amount: 50
      period: "year"
  protections:
    - "Primary rental car insurance"
    - "Trip delay insurance"
    - "Purchase protection"

eligibility:
  rules:
    - "chase_5_24"

meta:
  last_verified: "2026-03-01"
---