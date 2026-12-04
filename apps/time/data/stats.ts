import type { CourseTimelineData } from "../types/timeline";

/**
 * Historical Discoveries Course Dataset:
 * "Foundations of Probability, Statistical Inference & Machine Learning"
 *
 * Follows the chronological arc from the 17th-century dice games
 * to modern foundation models.
 */
export const statisticsCourseTimeline: CourseTimelineData = {
  courseId: "course-stat-ml-01",
  title: "History of Statistical Reasoning & Machine Learning",
  subtitle:
    "From Fermat & Pascal’s correspondence to modern generative attention",
  description:
    "An interactive chronological journey documenting how human thinkers mastered uncertainty, inferred unseen patterns from data, and laid the foundations of artificial intelligence.",
  subject: "Mathematics & Artificial Intelligence",
  accentColor: "#10b981",
  milestones: [
    {
      id: "fermat-pascal-1654",
      year: 1654,
      formattedYear: "1654",
      label: "Problem of Points",
      title: "The Birth of Mathematical Probability",
      discoverer: {
        name: "Pierre de Fermat & Blaise Pascal",
        role: "Mathematicians & Polymaths",
        lifespan: "1601–1665 / 1623–1662",
        affiliation: "Paris / Toulouse, France",
        avatar:
          "https://images.unsplash.com/photo-1544717305-2782549b5136?w=150&auto=format&fit=crop&q=80",
      },
      status: "covered",
      summary:
        "A famous exchange of letters analyzing how to fairly divide stakes in an interrupted game of chance, giving birth to combinatorial probability.",
      description:
        "In the summer of 1654, Pascal wrote to Fermat regarding the Chevalier de Méré’s gambling puzzle. Together, they developed the concept of expected value and the arithmetic triangle.",
      media: {
        imageUrl:
          "https://images.unsplash.com/photo-1518133910546-b6c2fb7d79e3?w=600&auto=format&fit=crop&q=80",
        caption: "Combinatorial trees analyzing fair division of stakes",
        formula: "E[X] = \\sum x_i P(X = x_i)",
        keyInsight:
          "Probability can mathematically quantify uncertainty before the future unfolds.",
      },
      significance:
        "Transformed chance from superstition into a rigorous mathematical discipline.",
      tags: ["Combinatorics", "Expected Value", "Foundations"],
    },
    {
      id: "bernoulli-1689",
      year: 1689,
      formattedYear: "1689",
      label: "Law of Large Numbers",
      title: "Ars Conjectandi & The Weak Law",
      discoverer: {
        name: "Jakob Bernoulli",
        role: "Mathematician",
        lifespan: "1655–1705",
        affiliation: "University of Basel, Switzerland",
        avatar:
          "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80",
      },
      status: "covered",
      summary:
        "Proved that as the number of independent trials increases, the observed sample proportion converges toward theoretical probability.",
      description:
        "Bernoulli spent twenty years perfecting the proof published posthumously in Ars Conjectandi (1713). It proved that empirical observation reflects true underlying probability.",
      media: {
        imageUrl:
          "https://images.unsplash.com/photo-1509228468518-180dd4864904?w=600&auto=format&fit=crop&q=80",
        caption: "Convergence of sample means over repeated coin tosses",
        formula:
          "\\lim_{n \\to \\infty} P(|\\bar{X}_n - \\mu| < \\epsilon) = 1",
        keyInsight:
          "Large samples reveal hidden truth through frequency stabilization.",
      },
      significance:
        "Provided the mathematical bridge between theoretical probability and empirical data collection.",
      tags: ["Convergence", "Sampling", "Limit Theorems"],
    },
    {
      id: "de-moivre-1738",
      year: 1738,
      formattedYear: "1738",
      label: "Normal Approximation",
      title: "The Doctrine of Chances & Bell Curve",
      discoverer: {
        name: "Abraham de Moivre",
        role: "Huguenot Mathematician",
        lifespan: "1667–1754",
        affiliation: "Royal Society of London",
        avatar:
          "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80",
      },
      status: "covered",
      summary:
        "Discovered the first mathematical formulation of the bell curve as an approximation to binomial distributions for large sample sizes.",
      description:
        "While calculating factorial expansions for large coin tosses, de Moivre derived the exponential function that describes what we now know as the Gaussian distribution.",
      media: {
        imageUrl:
          "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=600&auto=format&fit=crop&q=80",
        caption:
          "The continuous bell curve enveloping discrete binomial columns",
        formula: "f(x) \\propto e^{-x^2 / 2\\sigma^2}",
        keyInsight:
          "Summing random coin flips shapes a universal, smooth continuous curve.",
      },
      significance: "Precursor to the Central Limit Theorem.",
      tags: ["Normal Distribution", "Binomial Approximation"],
    },
    {
      id: "bayes-1763",
      year: 1763,
      formattedYear: "1763",
      label: "Bayesian Updating",
      title: "An Essay Towards Solving a Problem in the Doctrine of Chances",
      discoverer: {
        name: "Reverend Thomas Bayes",
        role: "Philosopher & Minister",
        lifespan: "1701–1761",
        affiliation: "Tunbridge Wells, England",
        avatar:
          "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&auto=format&fit=crop&q=80",
      },
      status: "covered",
      summary:
        "Introduced inverse probability: updating the belief in a hypothesis in light of newly observed evidence.",
      description:
        "Presented to the Royal Society by Richard Price after Bayes’ death, this work formulated the fundamental paradigm of inverse inference: reasoning backwards from effects to causes.",
      media: {
        imageUrl:
          "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=600&auto=format&fit=crop&q=80",
        caption:
          "Prior knowledge combined with evidence likelihood yields posterior certainty",
        formula: "P(H | E) = \\frac{P(E | H) P(H)}{P(E)}",
        keyInsight:
          "Probability is not just frequency; it is a quantified degree of belief that evolves with evidence.",
      },
      significance:
        "Lays the conceptual foundation for all modern probabilistic inference and machine learning.",
      tags: ["Bayesian Inference", "Inverse Probability", "Priors"],
    },
    {
      id: "gauss-1795",
      year: 1795,
      formattedYear: "1795",
      label: "Least Squares",
      title: "Method of Least Squares & The Ceres Orbit",
      discoverer: {
        name: "Carl Friedrich Gauss",
        role: "Astronomer & Mathematician",
        lifespan: "1777–1855",
        affiliation: "University of Göttingen, Germany",
        avatar:
          "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150&auto=format&fit=crop&q=80",
      },
      status: "covered",
      summary:
        "Invented least squares regression to predict the trajectory and rediscover the dwarf planet Ceres from scarce observational points.",
      description:
        "Gauss minimized the sum of squared residuals to find optimal parameters under Gaussian noise, laying the groundwork for optimization and linear regression.",
      media: {
        imageUrl:
          "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=600&auto=format&fit=crop&q=80",
        caption:
          "Minimizing orthogonal squared deviations between observations and orbital model",
        formula: "\\hat{\\beta} = (X^T X)^{-1} X^T y",
        keyInsight:
          "Errors cancel symmetrically when penalizing quadratic distance.",
      },
      significance:
        "The workhorse algorithm of scientific curve fitting and regression modeling.",
      tags: ["Optimization", "Regression", "Astronomy"],
    },
    {
      id: "laplace-1812",
      year: 1812,
      formattedYear: "1812",
      label: "Central Limit Theorem",
      title: "Théorie Analytique des Probabilités",
      discoverer: {
        name: "Pierre-Simon Laplace",
        role: "Astronomer & Mathematician",
        lifespan: "1749–1827",
        affiliation: "Académie des Sciences, France",
        avatar:
          "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
      },
      status: "covered",
      summary:
        "Rigorous formulation of the Central Limit Theorem and universal applicability of the Gaussian error law.",
      description:
        "Laplace proved that the sum of independent random variables tends toward a normal distribution regardless of their original individual shapes.",
      media: {
        imageUrl:
          "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?w=600&auto=format&fit=crop&q=80",
        caption:
          "Independent variables averaging into a universal bell envelope",
        formula:
          "\\sqrt{n}(\\bar{X}_n - \\mu) \\xrightarrow{d} \\mathcal{N}(0, \\sigma^2)",
        keyInsight:
          "Diverse individual variations aggregate into universal orderly regularities.",
      },
      significance:
        "Justified why Gaussian distributions appear ubiquitously across physics and social sciences.",
      tags: ["Central Limit Theorem", "Probability Theory"],
    },
    {
      id: "poisson-1837",
      year: 1837,
      formattedYear: "1837",
      label: "Law of Small Numbers",
      title: "Recherches sur la Probabilité des Jugements",
      discoverer: {
        name: "Siméon Denis Poisson",
        role: "Mathematician & Physicist",
        lifespan: "1781–1840",
        affiliation: "École Polytechnique, France",
        avatar:
          "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=150&auto=format&fit=crop&q=80",
      },
      status: "covered",
      summary:
        "Modeled the probability of discrete, rare events occurring independently within a fixed interval of space or time.",
      description:
        "Famous for predicting rare counts, such as Prussian soldiers killed by horse kicks, telephone call bursts, and radioactive decays.",
      media: {
        imageUrl:
          "https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=600&auto=format&fit=crop&q=80",
        caption: "Discrete event arrival rates over continuous timelines",
        formula: "P(X = k) = \\frac{\\lambda^k e^{-\\lambda}}{k!}",
        keyInsight:
          "Rare events aggregate predictably when observation windows broaden.",
      },
      significance:
        "Foundation for queuing theory, Poisson point processes, and reliability engineering.",
      tags: ["Poisson Process", "Discrete Probability"],
    },
    {
      id: "galton-1888",
      year: 1888,
      formattedYear: "1888",
      label: "Regression to Mean",
      title: "Co-relations and Their Measurement",
      discoverer: {
        name: "Francis Galton",
        role: "Polymath & Statistician",
        lifespan: "1822–1911",
        affiliation: "London, England",
        avatar:
          "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&auto=format&fit=crop&q=80",
      },
      status: "covered",
      summary:
        'Discovered the phenomenon of regression toward mediocrity and coined the statistical term "correlation coefficient".',
      description:
        "By measuring sweet pea seeds and parent-child heights, Galton noticed extreme parents tend to have children closer to the population average.",
      media: {
        imageUrl:
          "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=600&auto=format&fit=crop&q=80",
        caption:
          "Elliptical contour scatterplots showing correlation coefficients",
        formula:
          "r = \\frac{\\sum (x - \\bar{x})(y - \\bar{y})}{\\sqrt{\\sum (x - \\bar{x})^2 \\sum (y - \\bar{y})^2}}",
        keyInsight:
          "Inherited characteristics naturally gravitate back toward the collective mean.",
      },
      significance:
        "Gave birth to modern bivariate statistics, correlation, and regression nomenclature.",
      tags: ["Correlation", "Regression", "Biometrics"],
    },
    {
      id: "pearson-1900",
      year: 1900,
      formattedYear: "1900",
      label: "Chi-Square Test",
      title: "On the Criterion that a Given System of Deviations is Such...",
      discoverer: {
        name: "Karl Pearson",
        role: "Founding Biometrician",
        lifespan: "1857–1936",
        affiliation: "University College London, England",
        avatar:
          "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150&auto=format&fit=crop&q=80",
      },
      status: "covered",
      summary:
        "Created the Chi-Square goodness-of-fit test, founding formal statistical hypothesis testing and goodness-of-fit metrics.",
      description:
        "Pearson developed rigorous mathematical tools to determine whether observed categorical frequencies deviate significantly from theoretical expectations.",
      media: {
        imageUrl:
          "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&auto=format&fit=crop&q=80",
        caption: "Quantifying observed vs expected distribution divergence",
        formula: "\\chi^2 = \\sum \\frac{(O_i - E_i)^2}{E_i}",
        keyInsight:
          "Deviations can be formally tested against null random chance.",
      },
      significance:
        "Established the first modern objective test of scientific hypothesis validity.",
      tags: ["Hypothesis Testing", "Goodness of Fit", "Chi-Square"],
    },
    {
      id: "student-1908",
      year: 1908,
      formattedYear: "1908",
      label: "Student’s t-Distribution",
      title: "The Probable Error of a Mean",
      discoverer: {
        name: 'William Sealy Gosset ("Student")',
        role: "Brewery Chemist & Statistician",
        lifespan: "1876–1937",
        affiliation: "Guinness Brewery, Dublin, Ireland",
        avatar:
          "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80",
      },
      status: "upcoming",
      summary:
        "Solved how to estimate confidence and conduct tests on small sample sizes when true population variance is unknown.",
      description:
        'Writing under the pseudonym "Student" due to Guinness trade secret policies, Gosset revolutionized industrial quality control for batches with small sample counts.',
      media: {
        imageUrl:
          "https://images.unsplash.com/photo-1584438784894-089d6a62b8fa?w=600&auto=format&fit=crop&q=80",
        caption:
          "Heavier tails compensating for uncertainty in small sample variances",
        formula: "t = \\frac{\\bar{x} - \\mu}{s / \\sqrt{n}}",
        keyInsight:
          "Small samples carry extra uncertainty reflected in heavier distribution tails.",
      },
      significance:
        "Enabled accurate statistical inference in real-world experiments with limited data.",
      tags: ["Small Samples", "t-Test", "Quality Control"],
    },
    {
      id: "fisher-1925",
      year: 1925,
      formattedYear: "1925",
      label: "Maximum Likelihood",
      title: "Statistical Methods for Research Workers",
      discoverer: {
        name: "Ronald A. Fisher",
        role: "Geneticist & Statistician",
        lifespan: "1890–1962",
        affiliation: "Rothamsted Experimental Station, England",
        avatar:
          "https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=150&auto=format&fit=crop&q=80",
      },
      status: "upcoming",
      summary:
        "Systematized Maximum Likelihood Estimation (MLE), Analysis of Variance (ANOVA), and randomized experimental design.",
      description:
        "Fisher unified mathematical statistics with biology and agriculture, establishing p-values, significance testing, and sufficient statistics.",
      media: {
        imageUrl:
          "https://images.unsplash.com/photo-1507668077129-56e32842fceb?w=600&auto=format&fit=crop&q=80",
        caption: "Parameter estimation maximizing likelihood surface curvature",
        formula:
          "\\hat{\\theta}_{\\text{MLE}} = \\arg\\max_{\\theta} \\log L(\\theta; X)",
        keyInsight:
          "Pick the model parameter that makes the observed data most probable.",
      },
      significance:
        "The philosophical and computational engine of modern parametric inference.",
      tags: ["MLE", "ANOVA", "Experimental Design"],
    },
    {
      id: "kolmogorov-1933",
      year: 1933,
      formattedYear: "1933",
      label: "Axiomatic Probability",
      title: "Grundbegriffe der Wahrscheinlichkeitsrechnung",
      discoverer: {
        name: "Andrey Kolmogorov",
        role: "Mathematician",
        lifespan: "1903–1987",
        affiliation: "Moscow State University, USSR",
        avatar:
          "https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=150&auto=format&fit=crop&q=80",
      },
      status: "upcoming",
      summary:
        "Unified probability with measure theory through five elegant axioms, placing stochastic mathematics on unassailable foundations.",
      description:
        "Defined probability spaces as measure triples $(\\Omega, \\mathcal{F}, P)$, ending decades of paradoxes (such as Bertrand’s paradox).",
      media: {
        imageUrl:
          "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=600&auto=format&fit=crop&q=80",
        caption:
          "Sigma-algebras and measurable spaces encapsulating event universes",
        formula:
          "P\\left(\\bigcup_{i=1}^\\infty E_i\\right) = \\sum_{i=1}^\\infty P(E_i)",
        keyInsight:
          "Probabilities are bounded measure functions on sigma-algebras.",
      },
      significance:
        "Standardized the mathematical language of stochastic processes for the modern era.",
      tags: ["Measure Theory", "Axioms", "Stochastics"],
    },
    {
      id: "shannon-1948",
      year: 1948,
      formattedYear: "1948",
      label: "Information Entropy",
      title: "A Mathematical Theory of Communication",
      discoverer: {
        name: "Claude Shannon",
        role: "Mathematician & Electrical Engineer",
        lifespan: "1916–2001",
        affiliation: "Bell Laboratories, New Jersey, USA",
        avatar:
          "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&auto=format&fit=crop&q=80",
      },
      status: "upcoming",
      summary:
        "Quantified information and uncertainty mathematically as entropy, establishing digital communications and cross-entropy loss.",
      description:
        'Shannon defined the "bit" and showed that information is the reduction of uncertainty, connecting statistical physics to communications and machine learning.',
      media: {
        imageUrl:
          "https://images.unsplash.com/photo-1518770660439-4636190af475?w=600&auto=format&fit=crop&q=80",
        caption:
          "Bits and entropy channels quantifying surprise in data transmission",
        formula: "H(X) = -\\sum p(x) \\log_2 p(x)",
        keyInsight:
          "Uncertainty is measurable in bits: the higher the surprise, the greater the information.",
      },
      significance:
        "The core metric behind digital compression, cryptography, and modern neural network loss functions.",
      tags: ["Information Theory", "Entropy", "Loss Functions"],
    },
    {
      id: "rosenblatt-1958",
      year: 1958,
      formattedYear: "1958",
      label: "The Perceptron",
      title: "The Perceptron: A Probabilistic Model for Information Storage",
      discoverer: {
        name: "Frank Rosenblatt",
        role: "Psychologist & Computer Scientist",
        lifespan: "1928–1971",
        affiliation: "Cornell Aeronautical Laboratory, USA",
        avatar:
          "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
      },
      status: "upcoming",
      summary:
        "Built the first trainable artificial neural network algorithm capable of learning linear decision boundaries from empirical input.",
      description:
        "Rosenblatt demonstrated hardware capable of classifying visual punch cards by adjusting weights proportional to prediction errors.",
      media: {
        imageUrl:
          "https://images.unsplash.com/photo-1507413245164-6160d8298b31?w=600&auto=format&fit=crop&q=80",
        caption:
          "Weighted input signals passing through threshold activation gates",
        formula: "y = f(\\mathbf{w}^T \\mathbf{x} + b)",
        keyInsight:
          "Machines can iteratively tune internal weights to learn classification boundaries.",
      },
      significance:
        "The biological and computational ancestor of modern artificial neural networks.",
      tags: ["Perceptron", "Neural Networks", "Early AI"],
    },
    {
      id: "tukey-1977",
      year: 1977,
      formattedYear: "1977",
      label: "Exploratory Data Analysis",
      title: "Exploratory Data Analysis & The Boxplot",
      discoverer: {
        name: "John W. Tukey",
        role: "Statistician",
        lifespan: "1915–2000",
        affiliation: "Princeton University & Bell Labs, USA",
        avatar:
          "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150&auto=format&fit=crop&q=80",
      },
      status: "upcoming",
      summary:
        "Pioneered Exploratory Data Analysis (EDA), stem-and-leaf plots, and boxplots to reveal structural anomalies before modeling.",
      description:
        "Tukey urged statisticians to look directly at visual data distributions rather than blindly applying confirmatory p-tests.",
      media: {
        imageUrl:
          "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&auto=format&fit=crop&q=80",
        caption:
          "Quartiles, medians, and whiskers capturing distribution asymmetries",
        formula: "\\text{IQR} = Q_3 - Q_1",
        keyInsight:
          "Visual exploration prevents modelers from imposing false assumptions on real phenomena.",
      },
      significance:
        "Shaped modern data science workflows and interactive visual analytics.",
      tags: ["EDA", "Visualization", "Boxplots"],
    },
    {
      id: "backprop-1986",
      year: 1986,
      formattedYear: "1986",
      label: "Backpropagation",
      title: "Learning Representations by Back-Propagating Errors",
      discoverer: {
        name: "David Rumelhart, Geoffrey Hinton & Ronald Williams",
        role: "Cognitive Scientists & AI Pioneers",
        lifespan: "1942–2011 / 1947–present",
        affiliation: "UC San Diego & Carnegie Mellon, USA",
        avatar:
          "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80",
      },
      status: "upcoming",
      summary:
        "Demonstrated that multi-layer neural networks could learn complex non-linear representations using gradient descent and the chain rule.",
      description:
        "By propagating output loss backwards through layers, backpropagation unlocked deep architectures that overcame the limitations of single-layer perceptrons.",
      media: {
        imageUrl:
          "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=600&auto=format&fit=crop&q=80",
        caption:
          "Loss gradients flowing backwards through deep multi-layer directed graphs",
        formula:
          "\\frac{\\partial \\mathcal{L}}{\\partial w_{ij}} = \\frac{\\partial \\mathcal{L}}{\\partial a_j} \\frac{\\partial a_j}{\\partial z_j} \\frac{\\partial z_j}{\\partial w_{ij}}",
        keyInsight:
          "The calculus chain rule allows deep networks to automatically discover internal representations.",
      },
      significance: "Triggered the modern deep learning revolution.",
      tags: ["Deep Learning", "Backpropagation", "Gradient Descent"],
    },
    {
      id: "breiman-2001",
      year: 2001,
      formattedYear: "2001",
      label: "Random Forests",
      title: "Random Forests & Statistical Modeling: The Two Cultures",
      discoverer: {
        name: "Leo Breiman",
        role: "Statistician",
        lifespan: "1928–2005",
        affiliation: "UC Berkeley, California, USA",
        avatar:
          "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&auto=format&fit=crop&q=80",
      },
      status: "upcoming",
      summary:
        "Introduced bagging and Random Forests, bridging classical stochastic data modeling with algorithmic machine learning predictive culture.",
      description:
        "Breiman argued that predictive algorithmic models often outperform simple parametric models when dealing with high-dimensional complex data.",
      media: {
        imageUrl:
          "https://images.unsplash.com/photo-1511497584788-87676104235f?w=600&auto=format&fit=crop&q=80",
        caption:
          "Ensemble of decorrelated decision trees voting on predictions",
        formula:
          "\\hat{f}(\\mathbf{x}) = \\frac{1}{B} \\sum_{b=1}^B T_b(\\mathbf{x}; \\Theta_b)",
        keyInsight:
          "Combining many weak, decorrelated learners drastically reduces variance without increasing bias.",
      },
      significance:
        "The benchmark tabular model of modern applied machine learning.",
      tags: ["Ensembles", "Decision Trees", "Machine Learning"],
    },
    {
      id: "vaswani-2017",
      year: 2017,
      formattedYear: "2017",
      label: "Attention Mechanism",
      title: "Attention Is All You Need & The Transformer",
      discoverer: {
        name: "Ashish Vaswani et al.",
        role: "Google Brain & Google Research Team",
        lifespan: "2017",
        affiliation: "Mountain View, California, USA",
        avatar:
          "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150&auto=format&fit=crop&q=80",
      },
      status: "upcoming",
      summary:
        "Replaced recurrence with scaled dot-product self-attention, allowing parallelized sequence modeling and launching the Transformer era.",
      description:
        "Transformers compute dynamic contextual affinity scores across all sequence tokens simultaneously, enabling GPT, Claude, Gemini, and AlphaFold.",
      media: {
        imageUrl:
          "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=600&auto=format&fit=crop&q=80",
        caption:
          "Query-Key-Value similarity matrices generating dynamic contextual embeddings",
        formula:
          "\\text{Attention}(Q, K, V) = \\text{softmax}\\left(\\frac{QK^T}{\\sqrt{d_k}}\\right) V",
        keyInsight:
          "Every token can dynamically route attention to any other token regardless of sequence distance.",
      },
      significance:
        "The universal architectural backbone of modern Large Language Models and Foundation AI.",
      tags: ["Transformers", "Self-Attention", "Large Language Models"],
    },
    {
      id: "diffusion-2023",
      year: 2023,
      formattedYear: "2023",
      label: "Probabilistic Diffusion",
      title: "Score-Based Generative Modeling & Latent Diffusion",
      discoverer: {
        name: "Sohl-Dickstein, Song, Ho et al.",
        role: "Generative AI Researchers",
        lifespan: "2015–2023",
        affiliation: "Stanford University & Stability AI",
        avatar:
          "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80",
      },
      status: "upcoming",
      summary:
        "Reversed thermodynamics diffusion: adding stochastic noise to data, then training neural score networks to reverse entropy and synthesize high-fidelity reality.",
      description:
        "By framing generation as stochastic Langevin dynamics and reverse differential equations, diffusion models revolutionized image, video, and molecular generation.",
      media: {
        imageUrl:
          "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&auto=format&fit=crop&q=80",
        caption:
          "Iterative score-based denoising synthesizing structured signals out of pure entropy",
        formula:
          "p_\\theta(\\mathbf{x}_{t-1} | \\mathbf{x}_t) = \\mathcal{N}(\\mathbf{x}_{t-1}; \\mu_\\theta(\\mathbf{x}_t, t), \\Sigma_\\theta(\\mathbf{x}_t, t))",
        keyInsight:
          "Synthesizing knowledge is the time-reversal of adding entropy to truth.",
      },
      significance:
        "United 17th-century Brownian stochastics with state-of-the-art multimodal AI generation.",
      tags: ["Diffusion Models", "Score Matching", "Generative AI"],
    },
  ],
};
