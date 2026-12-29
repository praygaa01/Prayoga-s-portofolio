/**
 * Every project on the site. To add one, copy an entry, change the fields and
 * put its screenshots in public/projects. The order here is the order on the page.
 *
 * Optional sections (findings, recommendations and so on) are hidden when left out,
 * so an unfinished project never shows an empty heading.
 */
export type Category =
  | "Data Analytics"
  | "Business Intelligence"
  | "Business Analysis"
  | "Python"
  | "SQL"
  | "Other Projects";

export const categories: Category[] = [
  "Data Analytics",
  "Business Intelligence",
  "Business Analysis",
  "Python",
  "SQL",
  "Other Projects",
];

/** Say plainly where the data comes from. Never label made-up data as real. */
export type DataKind = "Real data" | "Public dataset" | "Simulated data" | "Synthetic data" | "Sample data";

export type Shot = { src: string; width: number; height: number; alt: string; caption: string };

export type Project = {
  /** true = not shown anywhere on the site. Delete the line to show it again. */
  hidden?: boolean;
  slug: string;
  title: string;
  /** One sentence with the main takeaway. */
  takeaway: string;
  description: string;
  categories: Category[];
  /** The category shown on the card. */
  label: string;
  status: string;
  repo: string;
  demo?: string;
  dataset: { kind: DataKind; name: string; detail: string };
  problem: string;
  objectives: string[];
  preparation?: string[];
  method: string[];
  visualization?: string;
  shots: Shot[];
  findings?: string[];
  recommendations?: string[];
  limitations: string[];
  deliverables: string[];
  /** Skill name (as in skills.ts) and how this project used it. */
  skills: Record<string, string>;
};

const github = "https://github.com/praygaa01";

export const allProjects: Project[] = [
  {
    slug: "indonesia-food-price-intelligence",
    title: "Indonesia Food Price Intelligence",
    takeaway: "Chilli prices swing about 20 times more than rice, and much of that movement is local.",
    description:
      "Nine years of daily prices for 10 staple foods in 34 provinces, turned into a pipeline and a five-page Power BI dashboard.",
    categories: ["Data Analytics", "Business Intelligence", "Python"],
    label: "Data analytics",
    status: "Complete. December 2026 data is still partial.",
    repo: `${github}/indonesia-food-price-intelligence`,
    dataset: {
      kind: "Real data",
      name: "PIHPS, Bank Indonesia",
      detail:
        "About 798,000 daily retail price rows from traditional markets, January 2018 to December 2026. The prices are all rights reserved, so the repository has scripts that download them instead of a copy.",
    },
    problem:
      "Sudden food price increases hurt low-income households most, because food takes a larger share of what they spend. Governments, distributors and retailers need to know which foods are unstable, where, and whether a jump is local or nationwide. A national average hides all of that.",
    objectives: [
      "Rank staple foods by how unstable their prices are.",
      "Find the provinces with the highest and lowest prices.",
      "Test whether prices really rise around Ramadan, Eid and Christmas.",
      "Detect abnormal movements, and check if past patterns can warn of future ones.",
    ],
    preparation: [
      "Doubtful prices are flagged, never silently deleted.",
      "Holiday prices are left out of weekly figures. Since 2023, 87 to 91% of them simply repeat the previous price.",
      "Days with fewer than 25 provinces reporting are marked as low coverage.",
      "Large moves that last are kept, because they are real price changes.",
    ],
    method: [
      "Volatility is the typical weekly price change in the median province.",
      "Prices around each holiday are compared with ordinary weeks, across nine Eids and eight Christmases.",
      "Abnormal movements are found with a rolling score that only uses past data.",
      "A SARIMA forecast is tested against two simple baselines on months it had never seen.",
    ],
    visualization:
      "The Power BI report has five pages: national overview, commodity volatility, regional prices, seasonality and anomalies, and forecast with early warning.",
    shots: [
      { src: "/projects/food-1.png", width: 1443, height: 808, alt: "Power BI page with a food price index line, price change since 2018 by commodity and a table of latest prices", caption: "National overview" },
      { src: "/projects/food-2.png", width: 1443, height: 808, alt: "Power BI page ranking commodities by weekly volatility, with red and bird's eye chilli far ahead", caption: "Commodity volatility" },
      { src: "/projects/food-3.png", width: 1443, height: 808, alt: "Power BI page mapping price gaps by province, with the highest prices in Papua and Maluku", caption: "Regional price analysis" },
      { src: "/projects/food-4.png", width: 1443, height: 808, alt: "Power BI page showing price changes around Eid and unusual price episodes over time", caption: "Seasonality and anomalies" },
      { src: "/projects/food-5.png", width: 1443, height: 808, alt: "Power BI page comparing actual and forecast prices with early warning signals", caption: "Forecast and early warning" },
    ],
    findings: [
      "Red chilli moves 11.1% in a typical week. Rice moves 0.5%.",
      "Prices are highest in the east. Papua is typically 28% above the median province.",
      "Eid does not lift every price. Beef and chicken rose before Eid in 9 of 9 years, red chilli in only 3 of 9.",
      "Eggs rose before Christmas in 8 of 8 years.",
      "Past instability is a weak predictor. The early-warning signal caught only 24% of big moves.",
    ],
    recommendations: [
      "Monitor chillies weekly and by province, not only nationally.",
      "Plan beef, chicken and egg supply ahead of Eid, and review eggs from November.",
      "Treat garlic as a national supply issue, because it moves most in step across provinces.",
      "Do not base decisions on the forecast alone.",
    ],
    limitations: [
      "Prices are not adjusted for inflation.",
      "The survey covers sampled cities, not whole provinces.",
      "Nine Eids and eight Christmases are a small sample. These are patterns, not proof of cause.",
    ],
    deliverables: [
      "Python pipeline for collection, cleaning and analysis, with automated tests",
      "Five-page Power BI dashboard",
      "Five explained notebooks",
      "Written findings and methodology",
    ],
    skills: {
      Python: "Collection, cleaning and analysis pipeline",
      pandas: "Weekly and monthly price tables",
      statsmodels: "Seasonal decomposition and SARIMA forecasts",
      "Power BI": "Five-page report",
      DAX: "Report measures",
      "Data cleaning": "Flagging rules for holidays, gaps and errors",
      "Exploratory data analysis": "Five notebooks, from first look to anomalies",
      "Statistical analysis": "Volatility, co-movement and event comparison",
      "Data interpretation": "Patterns kept separate from untested hypotheses",
      "Dashboard development": "National, regional and seasonal views",
      "Business reporting": "Findings and recommendations by audience",
      "Data visualization": "Price index, gap map and anomaly charts",
      "Git and GitHub": "Dashboard stored as reviewable text files",
    },
  },
  {
    slug: "voucher-loyalty-analysis",
    title: "Do Vouchers Drive Purchases?",
    takeaway: "Voucher trips look 2.5 times more valuable. A fair comparison finds no clear extra spending.",
    description:
      "An analysis of promotions and loyalty for a grocery retailer, using SQL, Python and Power BI.",
    categories: ["Business Analysis", "Data Analytics", "Business Intelligence", "SQL", "Python"],
    label: "Business analysis",
    status: "Complete",
    repo: `${github}/voucher-loyalty-analysis`,
    dataset: {
      kind: "Simulated data",
      name: "The Complete Journey, dunnhumby (one-year edition)",
      detail:
        "2,469 households, 1.47 million receipt lines and 27 campaigns. The Python package describes the data as simulated from real shopping patterns, so the results show a method and are not facts about a specific retailer.",
    },
    problem:
      "A grocery retailer mails vouchers to its customers. Do they create additional purchases, or discount purchases that would have happened anyway? Both cases look identical in a normal sales report, but only one is worth paying for.",
    objectives: [
      "Measure whether mailed vouchers create extra spending.",
      "Group customers by value and loyalty.",
      "Measure retention and how it relates to promotions.",
      "Turn the results into steps a marketing team can take.",
    ],
    preparation: [
      "Timestamps were converted from UTC to US Eastern, so retail weeks start exactly on Monday.",
      "5,834 empty receipt lines and 4,872 duplicate coupon rows were removed.",
      "Fuel was kept out of the voucher comparison.",
      "Nine automatic checks stop the pipeline if the data is inconsistent.",
    ],
    method: [
      "Mailed and unmailed households are weighted to have the same earlier spending, trips and voucher use.",
      "Eight weeks before launch are held back as a test. The groups still differed by $6.80 a week there, so matching alone would have reported a false effect.",
      "The lift is the change from those weeks to the campaign weeks, mailed minus unmailed.",
      "Uncertainty comes from 1,000 repeated samples of households.",
    ],
    visualization:
      "Four Power BI pages on a star schema with 23 documented measures, plus a set of charts built to explain the result step by step.",
    shots: [
      { src: "/projects/voucher-lift.png", width: 1600, height: 704, alt: "Bar chart where the apparent voucher effect falls from $34.81 to $7.48 to $0.69 as the comparison gets fairer", caption: "The apparent effect nearly disappears" },
      { src: "/projects/voucher-event.png", width: 1600, height: 768, alt: "Line chart of weekly spending where mailed households already spend more before the campaign starts", caption: "Mailed households were already spending more" },
      { src: "/projects/voucher-dash-1.png", width: 1035, height: 575, alt: "Power BI executive overview with revenue, transactions and voucher share by month", caption: "Executive overview" },
      { src: "/projects/voucher-dash-2.png", width: 1035, height: 575, alt: "Power BI customer page with segments by households, revenue and spending", caption: "Customer intelligence" },
      { src: "/projects/voucher-dash-3.png", width: 1035, height: 575, alt: "Power BI retention page with a cohort table and monthly retention lines", caption: "Retention and loyalty" },
      { src: "/projects/voucher-dash-4.png", width: 1035, height: 575, alt: "Power BI promotions page with campaign performance and redemption rates", caption: "Promotional effectiveness" },
    ],
    findings: [
      "The estimated lift is $0.69 per household per week, with a 95% interval from -$0.59 to $1.98.",
      "Vouchers went to customers who were already better. Mailed households spent $34.81 more a week before the campaigns began.",
      "62% of redemptions went to households that had recently bought a covered product.",
      "The most valuable segment is 23% of households and 50% of revenue.",
      "Loyalty-card price cuts cost $792K, about 30 times more than coupon discounts.",
    ],
    recommendations: [
      "Run a randomised test before increasing the voucher budget. About 1,700 households per group would detect a 5% lift.",
      "Send vouchers for products a household does not buy yet.",
      "Report lift against a control group, not the value of voucher baskets.",
      "Look at loyalty-card price cuts first when searching for savings.",
    ],
    limitations: [
      "Vouchers were not sent at random, so this is careful estimation and not proof.",
      "A lift of up to about 6% cannot be ruled out.",
      "Product cost is not in the data, so profit is not reported.",
    ],
    deliverables: [
      "Four-page Power BI dashboard",
      "SQL schema, cleaning and business queries",
      "Python pipeline that rebuilds every table and chart",
      "Two-minute executive summary and full findings",
    ],
    skills: {
      SQL: "Cleaning, star schema and business queries",
      DuckDB: "Query engine for millions of rows on a laptop",
      Python: "Segments, cohorts and the fair comparison",
      pandas: "Household and campaign tables",
      "scikit-learn": "Model that balances the two household groups",
      Matplotlib: "Charts that explain the result",
      seaborn: "Exploration and segment charts",
      "Power BI": "Four-page dashboard",
      DAX: "23 documented measures",
      "Data cleaning": "Time zones, duplicates and empty lines",
      "Exploratory data analysis": "Baskets, trips and campaigns",
      "Statistical analysis": "Matching, difference-in-differences and intervals",
      "Data interpretation": "Separating an effect from a selection bias",
      "Dashboard development": "Star schema and four report pages",
      "Business reporting": "Executive summary for non-technical readers",
      "Data visualization": "Lift, cohort and event-study charts",
      "Git and GitHub": "Version control for code and report files",
    },
  },
  {
    slug: "sales-customer-performance",
    title: "Sales and Customer Performance",
    takeaway: "Sales grew towards the end of the year while margin slipped from 15.9% to 14.2%.",
    description:
      "A management report for a fictional electronics retailer, from raw order exports to a tested data model and six Power BI pages.",
    categories: ["Business Intelligence", "Business Analysis", "Data Analytics", "SQL", "Python"],
    label: "Business intelligence",
    status: "Complete",
    repo: `${github}/Sales-Customer-Performance-Analytics`,
    dataset: {
      kind: "Synthetic data",
      name: "NexaTech Retail, a fictional company",
      detail:
        "25,000 orders, 15,000 customers and 60 products for 2025, generated for this project. No real company, customer or transaction is included.",
    },
    problem:
      "Revenue was rising, which looked like good news. Management needed to know why each sale was earning less, which customers were drifting away, and which fix was worth doing first.",
    objectives: [
      "Explain what drives revenue and margin by product, region and customer.",
      "Find customers who used to buy often and have gone quiet.",
      "Rank improvement ideas by estimated profit.",
    ],
    preparation: [
      "Known errors were added to clean data, so tests can check whether cleaning really recovers it.",
      "Dates, payment labels, missing regions and prices ten times too high were corrected with documented rules.",
      "Discount and shipping are split over order lines, so every breakdown adds up to the same total.",
    ],
    method: [
      "Each metric has one definition, used in Python, SQL and DAX.",
      "SQL results are compared with Python results automatically.",
      "Customers are grouped by how recently, how often and how much they buy.",
      "Each recommendation is sized with simple arithmetic and clear assumptions.",
    ],
    visualization:
      "The Power BI report covers an executive overview, sales, customers, products, regions, and insights with recommendations. A product page opens by drill-through.",
    shots: [
      { src: "/projects/sales-1.png", width: 1316, height: 740, alt: "Power BI executive overview with revenue of Rp 96.9 billion, profit, orders and margin", caption: "Executive overview" },
      { src: "/projects/sales-margin.png", width: 1440, height: 928, alt: "Chart of monthly revenue rising while profit margin falls during 2025", caption: "Revenue up, margin down" },
      { src: "/projects/sales-2.png", width: 1316, height: 740, alt: "Power BI sales performance page", caption: "Sales performance" },
      { src: "/projects/sales-3.png", width: 1316, height: 740, alt: "Power BI customer analytics page with segments and repeat purchase rate", caption: "Customer analytics" },
      { src: "/projects/sales-4.png", width: 1316, height: 740, alt: "Power BI product analytics page", caption: "Product analytics" },
      { src: "/projects/sales-5.png", width: 1316, height: 740, alt: "Power BI regional analytics page with margin by region and category", caption: "Regional analytics" },
      { src: "/projects/sales-6.png", width: 1316, height: 740, alt: "Power BI page listing insights and recommendations", caption: "Insights and recommendations" },
    ],
    findings: [
      "Margin fell from 15.9% in the first quarter to 14.2% in the fourth, mainly because supplier costs rose faster than prices.",
      "Laptops and smartphones bring 75% of revenue at margins below 12%. Accessories earn 35.7%.",
      "Discounts above 10% cut consumer margin from 16.3% to 4.9%.",
      "1,442 formerly frequent customers are at risk. They spent Rp 17.4 billion in 2025.",
      "Cash on Delivery orders are cancelled twice as often as bank transfer orders.",
    ],
    recommendations: [
      "Review prices every month when supplier costs change. This is the largest opportunity, up to about Rp 1.07 billion.",
      "Offer accessories with every device. Only 26% of device orders include one.",
      "Adjust delivery fees for heavy items to remote regions.",
      "Win back at-risk customers, and keep a control group to measure the effect.",
    ],
    limitations: [
      "The data is synthetic and some patterns were designed, so the findings do not describe a real market.",
      "One year of data allows no year-over-year comparison.",
      "Profit leaves out salaries, marketing, payment fees and tax.",
    ],
    deliverables: [
      "Six-page Power BI report with a drill-through page",
      "PostgreSQL schema, views and 18 analytical queries",
      "Findings, ranked recommendations and a business analysis",
      "Excel control file that checks the report totals",
    ],
    skills: {
      Python: "Data generation, cleaning, analysis and tests",
      SQL: "Schema, views and 18 analytical queries",
      PostgreSQL: "Database for the model and the queries",
      pandas: "Cleaning and metric tables",
      Matplotlib: "Report figures",
      seaborn: "Report figures",
      "Power BI": "Six-page management report",
      DAX: "37 documented measures",
      "Microsoft Excel": "Control totals that check the report",
      "Data cleaning": "Thirteen documented cleaning rules",
      "Exploratory data analysis": "Products, regions, segments and payments",
      "Data interpretation": "Why margin falls while sales grow",
      "Dashboard development": "Star schema and six report pages",
      "Business reporting": "Recommendations ranked by estimated profit",
      "Data visualization": "Ten report figures and the dashboard",
      "Git and GitHub": "Version control and documentation",
    },
  },
  {
    slug: "network-incident-analytics",
    title: "Network Incident Analytics",
    takeaway: "Four incident categories cause 97% of all missed service targets.",
    description:
      "A live dashboard that shows where a network operations team misses its targets, inspired by an internship workflow.",
    categories: ["Data Analytics", "Business Intelligence", "Python"],
    label: "Dashboard",
    status: "Complete, with a live dashboard",
    repo: `${github}/network-incident-analysis`,
    demo: "https://network-incident-analysis-jbgyynvwbewrjyjkfxtqdf.streamlit.app/",
    dataset: {
      kind: "Synthetic data",
      name: "Generated incident tickets",
      detail:
        "10,000 incidents with 23 columns, September 2024 to July 2026. It contains no confidential company or customer data. 52 unresolved incidents are left out.",
    },
    problem:
      "A network operations team handles thousands of incidents. It needs to see which ones miss their service targets, which affect the most customers, and where prevention would help most.",
    objectives: [
      "Measure how often incidents miss their service-level target.",
      "Find the categories and causes behind most of the misses.",
      "Show where incidents affect the most customers.",
    ],
    preparation: [
      "Required columns are checked before anything is calculated.",
      "Duplicates are removed, and dates and durations are converted to usable types.",
      "Incidents without a resolution time are excluded from the metrics.",
    ],
    method: [
      "Compliance, resolution time and repeat rate are calculated for any combination of filters.",
      "Categories are compared by number of incidents, missed targets and customers affected.",
      "Incidents are placed on a map by location and cause.",
    ],
    visualization:
      "An interactive Streamlit dashboard with filters for province, priority, category and date, plus an incident map. You can open it in the browser.",
    shots: [
      { src: "/projects/network-1.jpg", width: 1600, height: 899, alt: "Streamlit dashboard with 9,948 incidents, 68.5% target compliance, a monthly trend and priority mix", caption: "Executive overview" },
      { src: "/projects/network-2.jpg", width: 1600, height: 899, alt: "Bar charts of incidents by category and top root causes", caption: "Categories and causes" },
      { src: "/projects/network-3.jpg", width: 1600, height: 899, alt: "Bar chart of average resolution time by province", caption: "Resolution time by province" },
      { src: "/projects/network-4.jpg", width: 1600, height: 899, alt: "Map of incidents coloured by root cause, with recommendations below", caption: "Incident map" },
    ],
    findings: [
      "31.5% of incidents miss their service target.",
      "Fiber cuts, weather damage, hardware failures and power failures cause 97% of all misses, but only 56% of incidents.",
      "Fiber cuts are 17% of incidents and 51% of all affected customers.",
      "Critical incidents are resolved fastest but miss most, because their target is about 45 minutes and they take 99 on average.",
    ],
    recommendations: [
      "Put prevention first for fiber cuts, such as route protection and backup paths.",
      "Review staffing and escalation for critical incidents.",
      "Check the incident mix of the team with the highest miss rate before judging its performance.",
    ],
    limitations: ["The data is synthetic, so the findings demonstrate the method and do not describe a real network."],
    deliverables: ["Live Streamlit dashboard", "Exploratory notebook", "Reusable cleaning, metric and chart modules"],
    skills: {
      Python: "Cleaning, metrics and dashboard code",
      pandas: "Incident metrics and filters",
      Plotly: "Interactive charts and the incident map",
      Streamlit: "Live dashboard with filters",
      "Data cleaning": "Type checks and duplicate removal",
      "Exploratory data analysis": "Causes, priorities and provinces",
      "Data interpretation": "Why critical incidents miss most targets",
      "Dashboard development": "Filters, key numbers and map",
      "Data visualization": "Trends, rankings and map",
      "Git and GitHub": "Version control and deployment source",
    },
  },
  {
    hidden: true,
    slug: "digital-bank-sentiment",
    title: "Digital Bank Review Sentiment",
    takeaway: "An app that reads Indonesian bank app reviews and labels them positive, neutral or negative.",
    description: "A Streamlit app with a text classifier trained on 2,500 Google Play reviews of five banking apps.",
    categories: ["Python", "Data Analytics"],
    label: "Python",
    status: "Working app. Model accuracy is not published.",
    repo: `${github}/sentimen_bank_digital`,
    dataset: {
      kind: "Real data",
      name: "Google Play reviews",
      detail:
        "2,500 reviews from October 2024 to December 2025, balanced over five apps and star ratings. Reviewer names and photos are not included.",
    },
    problem:
      "Digital banks receive more reviews than anyone can read. A quick label for each review makes it easier to see what customers think.",
    objectives: [
      "Predict the sentiment of a review written in Indonesian.",
      "Compare five banking apps by their current rating.",
      "Let anyone inspect the reviews the model learned from.",
    ],
    preparation: [
      "Text is changed to lowercase and only letters are kept.",
      "Common words are removed and words are reduced to their root with Sastrawi.",
      "Labels come from stars: 4 to 5 is positive, 3 is neutral, 1 to 2 is negative.",
    ],
    method: ["Words are weighted with TF-IDF.", "A Support Vector Machine predicts one of three labels."],
    visualization:
      "The app has three tabs: predict sentiment for pasted reviews, rank the banking apps, and browse the training data.",
    shots: [
      { src: "/projects/sentiment-1.png", width: 1280, height: 1000, alt: "Streamlit app in Indonesian where two pasted reviews are labelled positive and negative", caption: "Sentiment prediction (interface in Indonesian)" },
    ],
    limitations: [
      "Labels follow star ratings, so a sarcastic review can be labelled wrongly.",
      "Removing common words also drops negations such as \"tidak\" (not).",
      "The training notebook is not in the repository, so accuracy is not reported.",
    ],
    deliverables: ["Streamlit app with three tabs", "Trained classifier and labelled review data"],
    skills: {
      Python: "Text processing and app code",
      pandas: "Review tables",
      "scikit-learn": "TF-IDF and SVM classifier",
      Streamlit: "Three-tab app",
      "Data cleaning": "Text cleaning for Indonesian",
      "Git and GitHub": "Version control and documentation",
    },
  },
  {
    hidden: true,
    slug: "vehicle-credit-portal",
    title: "Vehicle Credit Application Portal",
    takeaway: "A paper-based credit process, redrawn as one digital workflow with a view for each role.",
    description: "A React prototype that follows a vehicle credit application from first entry to release of funds.",
    categories: ["Business Analysis", "Other Projects"],
    label: "Process design",
    status: "Front-end prototype",
    repo: `${github}/kredit_portal`,
    dataset: {
      kind: "Sample data",
      name: "Example applications",
      detail: "A few made-up applications held in memory. Changes reset when the page reloads.",
    },
    problem:
      "A paper process passes one application between marketing, a supervisor and the back office. Nobody sees the full picture, and missing documents are found late.",
    objectives: [
      "Map the process from application to payment.",
      "Give each role only the steps it is responsible for.",
      "Stop incomplete applications before they reach a supervisor.",
    ],
    method: [
      "The process is split into submission, approval, documents, signature and payment.",
      "Marketing enters customer, vehicle and loan data and confirms four required documents.",
      "Supervisors approve or reject with a note, and the back office moves approved applications forward.",
    ],
    visualization: "An overview shows how many applications are at each stage, with the full list below.",
    shots: [
      { src: "/projects/credit-1.png", width: 1280, height: 800, alt: "Portal overview in Indonesian with application counts, a six-step workflow and a list of applications", caption: "Overview for all roles (interface in Indonesian)" },
    ],
    limitations: ["Login, file upload, document creation and digital signatures are simulated or not included."],
    deliverables: ["Clickable React prototype with four views", "Workflow diagram"],
    skills: {
      React: "Four-view prototype with shared state",
      "Git and GitHub": "Version control and documentation",
    },
  },
  {
    hidden: true,
    slug: "e-commerce-dashboard",
    title: "E-Commerce Public Dashboard",
    takeaway: "Adding more product photos barely relates to selling more items.",
    description: "A Streamlit dashboard on Brazilian e-commerce data, built as a Dicoding data analysis project.",
    categories: ["Data Analytics", "Python"],
    label: "Data analytics",
    status: "Complete",
    repo: `${github}/E-Commerce_Public_Dashboard`,
    dataset: {
      kind: "Public dataset",
      name: "Brazilian E-Commerce Public Dataset by Olist",
      detail: "Customers, order items and products: 99,441 customer records, 112,650 items sold and 32,951 products.",
    },
    problem:
      "An online marketplace wants to know where its customers are, and whether adding product photos is worth the effort.",
    objectives: ["Show which states and cities have the most customers.", "Test whether photo count relates to sales."],
    preparation: ["Customers are counted by their unique ID, because the regular ID changes with every order."],
    method: [
      "Unique customers are counted by state and city.",
      "Photo count and items sold are compared with a rank correlation.",
    ],
    visualization: "A Streamlit dashboard where you choose how many states and cities to compare.",
    shots: [
      { src: "/projects/ecommerce-1.png", width: 1280, height: 800, alt: "Streamlit dashboard with 96,096 unique customers and a bar chart led by the state of São Paulo", caption: "Customers by state" },
    ],
    findings: [
      "Three states hold about 67% of the 96,096 unique customers. São Paulo state alone holds 42%.",
      "São Paulo city has 14,971 customers, more than twice as many as Rio de Janeiro.",
      "The rank correlation between photo count and items sold is 0.02.",
    ],
    limitations: ["A correlation of two columns cannot show what photos do for a single product."],
    deliverables: ["Streamlit dashboard"],
    skills: {
      Python: "Analysis and dashboard code",
      pandas: "Joining and counting orders, products and customers",
      Matplotlib: "Dashboard charts",
      Streamlit: "Interactive dashboard",
      "Exploratory data analysis": "Customers and product photos",
      "Data interpretation": "A correlation that says there is no pattern",
      "Dashboard development": "Two questions, one page",
      "Data visualization": "Ranked bar charts",
      "Git and GitHub": "Version control and documentation",
    },
  },
];

/** What visitors see. */
export const projects = allProjects.filter((project) => !project.hidden);

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}

/** The tools shown on cards: software only, not general skills. */
const softSkills = new Set([
  "Data cleaning",
  "Exploratory data analysis",
  "Statistical analysis",
  "Data interpretation",
  "Dashboard development",
  "Business reporting",
  "Data visualization",
  "Git and GitHub",
]);

export function toolsOf(project: Project) {
  return Object.keys(project.skills).filter((skill) => !softSkills.has(skill));
}

/** Repositories that the automatic GitHub list should never show. */
export const hiddenRepos = ["praygaa01", "David-s-note", "test1", "test2"];
