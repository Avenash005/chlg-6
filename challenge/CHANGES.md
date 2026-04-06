# CHANGES.md

## 🔹 Variable Renames

| Old Name | New Name       | Why                                            |
| -------- | -------------- | ---------------------------------------------- |
| d        | confessionData | unclear meaning, new name reflects stored data |
| arr      | confessionList | describes content clearly                      |
| x        | requestData    | represents incoming request body               |
| res2     | apiResponse    | improves readability and context               |

---

## 🔹 Function Splits

### handleAll() split into:

* validateConfessionInput()
* saveConfession()
* getAllConfessions()
* formatConfessionResponse()

### Why:

The original function handled multiple responsibilities including validation, database interaction, and response formatting. Splitting improves readability, testability, and maintainability.
