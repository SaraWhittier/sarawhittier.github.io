# Fire Recovery in the Okefenokee | Sara Whittier
# Input: GAMM_AR_data with site_id and fire_id from the analysis.
library(dplyr)
library(ggplot2)

# Summary of unique fires per site
fire_freq_summary <- GAMM_AR_data %>%
  group_by(site_id) %>%
  summarise(
    n_fires = n_distinct(fire_id),
    .groups = "drop"
  )

# Plot distribution
fig3_fire_freq <- ggplot(
  fire_freq_summary,
  aes(x = factor(n_fires))
) +
  geom_bar(
    fill = "#2b83ba",
    color = "black",
    width = 0.6,
    alpha = 0.85
  ) +
  geom_text(
    stat = "count",
    aes(label = after_stat(count)),
    vjust = -0.5,
    size = 4.5,
    fontface = "bold"
  ) +
  scale_y_continuous(
    expand = expansion(mult = c(0, 0.15))
  ) +
  labs(
    x = "Number of Wildfires Experienced (20-Year Window)",
    y = "Number of Sampling Sites",
    title = "Fire Frequency Distribution Across Okefenokee Sampling Sites"
  ) +
  theme_bw(base_size = 10) +
  theme(
    panel.grid.minor = element_blank()
  )

print(fig3_fire_freq)
