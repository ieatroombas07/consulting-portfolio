const portfolio = {
  "name": "Daniel Ha",
  "email": "danielhaa01@gmail.com",
  "linkedin": "https://www.linkedin.com/in/daniel-ha-615072330/",
  "intro": "I’m a University of Utah student pursuing management consulting. These projects show how my approach to business problems has evolved.",
  "bio": "I study Quantitative Analysis of Markets and Organizations (QAMO) at the University of Utah. I am pursuing a career in management consulting because of my interest in connecting data to decisions.",
  "cases": [
    {
      "title": "U.S. self-employment",
      "team": "Daniel Ha and Jonah Lange",
      "date": "2026-11-02",
      "role": "",
      "summary": "Used CPS data on employment rates to track trends across the years.",
      "skill": "Put percentages in context",
      "reflection": "I started by looking at trends across industries. Comparing rates with headcounts made the story clearer. The pool of employed college graduates grew fast enough for a smaller share to represent more people.",
      "cover": "city",
      "id": "self-employment",
      "format": "webp",
      "highlight": 4,
      "selection": true,
      "slides": [
        "Daniel Ha and Jonah Lange examined how U.S. self-employment changed from 2017 to 2026.",
        "The national rate rose from 9.91% to 9.99%, with a peak of 10.29% in 2022. The timing alone cannot establish a pandemic effect.",
        "Industry averages moved in different directions. Agriculture rose from 32.7% to 33.8% while construction fell from 23.5% to 21.9%.",
        "Among college graduates, the rate fell by 0.3 percentage points while the estimated count rose by 680,000. Each period covers a different population.",
        "Median nominal income grew more for wage and salary workers than for self-employed workers. These figures do not account for inflation."
      ]
    },
    {
      "title": "Summit Pines staffing",
      "team": "Daniel Ha and Nitdana Chi",
      "date": "2026-11-12",
      "role": "",
      "summary": "How could a holiday call center keep up with the excess demand? We proposed flexible shifts, self-service tracking and overflow support.",
      "skill": "Lead with a recommendation",
      "reflection": "In the first case I explained a trend. At Summit Pines I had to recommend a response. We opened with the staffing plan and its estimated cost, then showed when the 35 workstations would run out.",
      "cover": "peaks",
      "id": "summit-pines",
      "format": "webp",
      "highlight": 2,
      "selection": true,
      "slides": [
        "A holiday staffing proposal for the Summit Pines Home & Gift case by Daniel Ha and Nitdana Chi.",
        "The proposed budget totaled $618,826. The team recommended checking shift coverage and wait estimates before approving it.",
        "Average waits climbed from 14.8 seconds in October to 284.6 seconds in December. These averages include callers who hung up.",
        "We sized shifts for the busiest average hour and checked the forecast against a 60-second mean wait target.",
        "Daytime demand on peak dates consistently exceeded the usual weekday and weekend workload.",
        "Order status accounted for 61,069 calls, making it the largest category and a candidate for self-service.",
        "The proposed schedule varies by month, day type and shift. Overnight coverage needs further testing.",
        "Several peak shifts needed more than the 35 available workstations. Overflow support would serve demand beyond that limit.",
        "The model projected shorter waits in the busiest hours. A pilot would have to confirm those estimates.",
        "An October launch would require starting order tracking and recruiting in August, followed by training and agency coverage."
      ]
    },
    {
      "title": "Spotify song popularity",
      "team": "Daniel Ha and Jonah Lange",
      "date": "2026-12-17",
      "role": "",
      "summary": "Can the sound of a song predict its popularity? Across 4,494 Spotify tracks, loudness alone explained just 3.9% of the variation in popularity scores.",
      "skill": "Linear Regressions",
      "reflection": "The staffing case used a forecast to guide a decision. Here I examined how much confidence to place in a prediction. The scatterplots show why a statistically significant relationship can still tell us very little about an individual song.",
      "cover": "record",
      "id": "spotify",
      "format": "webp",
      "highlight": 3,
      "selection": true,
      "slides": [
        "Daniel Ha and Jonah Lange studied how individual audio features relate to track popularity on Spotify.",
        "The sample contains 4,494 tracks. Their average popularity score was 53.3 on a scale of 0 to 100.",
        "Loudness alone explained 3.92% of the variation in popularity scores. Tracks at similar loudness levels still had very different scores.",
        "Instrumentalness alone explained about 6% of the variation. Scores tended to be lower for tracks more likely to have no vocals.",
        "Neither single-feature model explained much of the variation in this sample. These associations do not show that changing a track will make it more popular."
      ]
    }
  ]
};
