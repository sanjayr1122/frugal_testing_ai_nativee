# Q12. Self-Healing Testing Engines: Graph-Based Structural Neighbor Analysis

## 1. Algorithmic Failures

The self-healing engine overweights CSS similarity and DOM proximity while ignoring semantic intent, action consequences and authorization boundaries. Adjacent elements with identical styling may perform unrelated operations. Missing confidence thresholds, candidate uniqueness checks and destructive-action safeguards allow false-positive locator recovery.

## 2. Confirmation Protocol and Weighted Scoring

Calculate normalized Levenshtein similarity as L = 1 − d(a,b)/max(|a|,|b|). Combine semantic action similarity (35%), graph-based DOM neighbor similarity (30%), Levenshtein similarity (20%), element role (10%) and CSS similarity (5%). Analyze parent-child relationships, sibling nodes, accessibility attributes and modal boundaries.

Require confidence above 95%, a unique candidate and verified semantic equivalence. Reject ambiguous matches. Block automatic healing of destructive actions regardless of confidence. Require explicit human authorization, isolated test environments and precondition validation. Enforce least-privilege permissions, verify postconditions and maintain audit logs. Fail safely whenever action intent remains uncertain.