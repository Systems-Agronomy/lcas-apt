---
title: "Reshape the data frame"
step: 4
icon: table-2
summary: "Convert the wide LCAS format into separate long-format tables, one per module."
---

## Reshape wide dataframe to long

Many surveys such as LSMS and DHS store their datasets in long format and per modules. One of the advantages of the LCAS is that it is relatively simple. It normally only surveys one plot (the largest one) per household. This makes it easy to use for analyses workflow that normally require data in wide format. It is also easier to handle for researchers with less experience in handling complicated and relational databases.

The standard data format for LCAS is therefore the wide format. For convenience, we provide here reshaping scripts that convert the wide format LCAS into separate modules in long format. This might be helpful for compatibility with other surveys and if researchers seek to collect data for multiple plots per household.

The code is stored in [data_shaping.R](/downloads/code/data_shaping.R).

```r
f <- "data/india_rice_17_18.csv"
df <- read.csv(f)
f <- "data/dictionary_with_questions.csv"
dict <- read.csv(f)

#Run reshaping functions that automatically safe the
#long format modules in outputs/long_db/module_names.csv
long_lcas(df,dict)

```
