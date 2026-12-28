# 1. 10 Checkout Edge-Case Scenarios

These scenarios reflect a typical production checkout. Demo sites such as SauceDemo may only check that fields are non-empty, so format and total rules may not be enforced.

| ID | Field | Type | Scenario & Test Input | Expected Behavior |
|---|---|---|---|---|
| TC-01 | First Name | Negative | Spaces only (`"   "`) | Trims whitespace, rejects the value as required/empty, and blocks navigation. |
| TC-02 | First Name | Boundary | 1 character (`"A"`), maximum length (e.g., 50 characters), and `max + 1` characters | Accepts 1 character and the maximum length while keeping the layout intact; rejects or prevents `max + 1` without silently truncating. |
| TC-03 | Last Name | Edge / Encoding | International characters, apostrophe, and hyphen (`"O'Connor-Müller"`) | Accepts the value and displays it identically on the confirmation page/order summary. |
| TC-04 | First / Last Name | Security / Negative | Script-tag XSS payload or SQL-like string (`' OR '1'='1`) | Escapes or rejects unsafe input; no script execution or server error occurs. |
| TC-05 | Postal Code | Negative | Letters or symbols (`"ABCDE"`, `"!@#$%"`) for a country requiring a numeric ZIP code | Shows a format error and blocks submission. |
| TC-06 | Postal Code | Boundary | Leading zero (`"02138"`), too short (`"1234"`), and too long (`"12345-67890"`) | Preserves the leading zero by treating the postal code as a string; rejects values outside the supported length. |
| TC-07 | Postal Code | Edge / Format | Alphanumeric international code (`"SW1A 1AA"` or `"M5V 3L9"`) | Accepts the value if the country is supported, or displays a clear country-specific validation message. |
| TC-08 | Cart Total | Boundary | Empty cart (navigate directly to checkout URL) or `$0.00` total after a 100% discount | Blocks or redirects an empty cart; handles a `$0.00` checkout cleanly without charging a payment card. |
| TC-09 | Cart Total | Precision | Decimal/tax combinations prone to floating-point drift (e.g., `$0.10 + $0.20`, or `$29.99 × 3` with 8.25% tax) | Uses correct currency rounding to 2 decimal places (`$0.30`, not `$0.30000000000000004`); subtotal plus tax equals grand total. |
| TC-10 | Cart Total | Negative / Integrity | Tampered negative price/quantity (`-50.00`) in the request payload, or an item removed in another tab before clicking Finish | Server recalculates the total using authoritative catalog prices, rejects negative or stale cart data, and prevents under-charging. |

## Notes

- Confirm actual business rules before treating assumptions (such as maximum name length or whether zero-value orders are allowed) as fixed requirements.
- Postal-code validation must depend on the selected country.
- Security tests pass when untrusted input is handled safely; rejecting the input is not the only acceptable behavior.
- The server must be the source of truth for prices, quantities, discounts, tax, and the final order total.










