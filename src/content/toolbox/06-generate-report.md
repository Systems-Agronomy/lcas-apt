---
title: "Generate a report"
step: 6
icon: file-chart-column
summary: "Produce an automated HTML report of key drivers and outcomes for any cleaned LCAS dataset."
---

After collecting the data, one of the powerful functions of the LCAS system is to provide automated and quick insights into key drivers and outcomes of agricultural systems at landscape level.

You can look at a [sample_report](/toolbox/sample-report/) for the India rice datasets of 2017 and 2018. After cleaning the dataset with the above procedures. You may use the following function to generate the same report for your LCAS dataset(s) of interest.

The code is stored in [generate_lcas_report.Rmd](/downloads/code/generate_lcas_report.Rmd).

```r
#read in the cleaned LCAS dataset
f <- "data/india_rice_17_18.csv"
df <- read.csv(f)

#run report generation function
generate_lcas_report(df,"outputs/reports/rice_india_17_18_report.html")
```
