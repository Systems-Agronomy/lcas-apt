---
title: "Introduction & question types"
order: 1
category: setup
icon: book-open
summary: "How to read the module pages: question types, variable names and form conventions."
form: "/downloads/forms/standard-template.xlsx"
formLabel: "Download the standard XLSForm template"
---

Every LCAS module is an [XLSForm](https://xlsform.org) that can be deployed with ODK or KoboToolbox. Each module page lists its questions in the order they appear on the enumerator's device. For each question you will see:

- the **variable name** that appears as a column in the dataset,
- a **question type** badge,
- the question text,
- and, where relevant, the answer **choices**, the condition for when the question is **shown**, and any **calculation** used to fill it.

## Question types

| Code | Type | What the enumerator does |
| --- | --- | --- |
| `(t)` | Text | Types free text with the keyboard. |
| `(i)` | Integer | Enters a whole number. |
| `(d)` | Decimal | Enters a decimal number. |
| `(s)` | Single select | Picks one option from a list. Often used for yes/no questions. |
| `(m)` | Multi-select | Picks one or more options from a list. |
| `(da)` | Date | Selects a date. |
| `(a)` | Auto-filled | Nothing. The value is filled or calculated from earlier answers. |
| `(c)` | Calculated | Nothing. The value is calculated from earlier answers. |
| `(n)` | Note | Reads a label. Notes give the enumerator instructions and have no input field. |

## Dynamic labels

In question labels, a variable written as `${variable_name}` is replaced with the answer the respondent gave earlier. For example, if `${crop_name}` was answered as *Rice*, the question "When did you sow `${crop_name}`?" appears on the device as "When did you sow Rice?".

> [!TIP] Building your own survey
> Pick the modules you need, then combine their XLSForms into one form. Check the **Depends on** notes on each module page: several modules reuse answers from the Respondent and Land unit modules.
