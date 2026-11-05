export type BlogCategory =
  | "Artificial Intelligence"
  | "Machine Learning"
  | "Deep Learning"
  | "Computer Vision"
  | "AI Agents"
  | "Data Science"
  | "Physics and AI"
  | "Research Journey";

export type BlogPost = {
  slug: string;
  title: string;
  description: string;
  date: string;
  displayDate: string;
  category: BlogCategory;
  tags: string[];
  readingTime: string;
  cover: "orbit" | "vision" | "agent" | "reproducible" | "evaluation";
  featured?: boolean;
  content: string;
};

export const blogCategories: BlogCategory[] = [
  "Artificial Intelligence",
  "Machine Learning",
  "Deep Learning",
  "Computer Vision",
  "AI Agents",
  "Data Science",
  "Physics and AI",
  "Research Journey",
];

export const blogPosts: BlogPost[] = [
  {
    slug: "from-orbits-to-embeddings",
    title: "From orbits to embeddings: a physicist's route into AI",
    description:
      "The habits I carried from physics into machine learning — and the ones I had to unlearn.",
    date: "2026-09-18",
    displayDate: "September 18, 2026",
    category: "Research Journey",
    tags: ["Physics", "Machine Learning", "Research"],
    readingTime: "6 min read",
    cover: "orbit",
    featured: true,
    content: `
Physics trained me to look at a complicated system and ask what could be measured. Not what the system *meant*, exactly, but what could be observed, what could be varied, and what could be predicted. That habit survived the move into data science almost intact.

What changed was the object of study. Instead of a pendulum, a field, or a particle, the system became a dataset. Instead of a differential equation, the model became a function learned from examples. The vocabulary was new. The underlying discipline was familiar.

## Models are approximations, not pronouncements

A physicist never confuses a model with the world. Newtonian mechanics is extraordinarily useful, but it is not the final description of motion. The map can be excellent without being the territory.

Machine learning would benefit from carrying that instinct more openly. A model with a high validation score is still a model: trained on a particular distribution, evaluated with a particular assumption, and silent about everything outside its experience. The question is not only "how accurate is it?" but "what is it a model of, and where does that model stop being useful?"

That question is especially sharp in scientific applications. A classifier that separates spiral galaxies from smooth ones has learned something real about morphology. But its errors are also informative. They tell us where the visual categories blur, where the data is thin, and where human labels may disagree.

## The transfer problem

The most difficult part of moving from physics to AI was not the mathematics. It was learning to work with systems whose behaviour is empirical rather than derived.

In physics, I could often reason from a principle to an expected outcome. In deep learning, an architecture that looks reasonable may fail for reasons nobody fully anticipated. The work becomes a loop: form a hypothesis, build a controlled experiment, inspect the evidence, and revise. That is still science — it is simply science with a much larger space of possible explanations.

I have come to appreciate evaluation as a research activity in its own right. Choosing a metric is choosing what counts as success. Reporting a confusion matrix is deciding that the shape of error matters. Comparing models without controlling the protocol produces a story, not a result.

## What physics still gives me

Three things stay with me:

1. **A preference for simple explanations.** If a complicated pipeline barely beats a simple baseline, the complexity needs to justify itself.
2. **Comfort with uncertainty.** Error bars, variation between runs, and disagreement between metrics are not inconveniences. They are the signal.
3. **Respect for the question.** Methods are interesting, but the reason to build them is to understand something worth understanding.

The route from orbits to embeddings is not a straight line. It is more like a change of coordinates: the same curiosity, expressed in a different frame.
`,
  },
  {
    slug: "cnns-vits-and-where-vision-lives",
    title: "CNNs, ViTs, and the question of where vision lives",
    description:
      "Convolutional locality and transformer attention are not just engineering choices. They encode different assumptions about images.",
    date: "2026-08-07",
    displayDate: "August 7, 2026",
    category: "Computer Vision",
    tags: ["CNN", "Vision Transformer", "Deep Learning"],
    readingTime: "7 min read",
    cover: "vision",
    featured: true,
    content: `
A convolutional network begins with a strong prior: nearby pixels are related. It slides small filters across an image, building up local features before combining them into larger patterns. A Vision Transformer begins with a weaker prior: split the image into patches, project them into tokens, and let self-attention decide which patches should influence one another.

Both approaches work. The interesting question is what their differences reveal about the images we give them.

## Locality is a useful assumption

For many visual tasks, locality is exactly right. The edge of an object is near the edge it continues. Texture is local. A galaxy's spiral arm has structure at a characteristic scale. Convolutional architectures bake that assumption into their design, which can make them data-efficient and robust.

But locality is also a constraint. A convolutional filter can only see a limited region at once. Deep networks extend that receptive field gradually, yet the path from one side of an image to another can still be long. Global relationships must be assembled indirectly.

## Attention buys flexibility

Self-attention lets every patch communicate with every other patch from the first layer. For tasks where global context matters — a distant object, a repeated pattern, a relationship between two regions — that flexibility can be valuable.

The cost is that attention has less built-in guidance about what to look at. It must learn spatial relationships from data. With enough data and the right training recipe, it can. With less data, the freedom can become a liability.

## The hybrid temptation

A hybrid CNN–ViT model is an appealing compromise: use convolutions to extract local features, then use attention to model their global relationships. On paper, this combines the strengths of both families.

In practice, a hybrid is not automatically better. It is another architecture with another set of design choices: where to attach attention, how much of the convolutional backbone to keep, how to train the components together, and how to compare it fairly with each parent model. The interesting research question is not "can we combine them?" but "under what conditions does the combination earn its extra complexity?"

## Comparing architectures is really comparing assumptions

This is why architectural comparisons need more than a leaderboard. A single accuracy number can hide the fact that two models are making different kinds of mistakes. Class-level precision and recall, calibration, confusion matrices, and performance under distribution shift all help reveal which assumptions are holding.

On a scientific dataset such as Galaxy Zoo 2, the visual differences between classes can be subtle. A model may learn the right global shape but miss a local feature, or vice versa. Looking at where errors concentrate is often more informative than asking which model won by a fraction of a point.

The useful question is not whether vision "lives" in convolution or attention. It is what each architecture makes easy, what it makes hard, and whether those trade-offs match the problem in front of us.
`,
  },
  {
    slug: "what-makes-an-ai-agent-agentic",
    title: "What makes an AI agent actually agentic?",
    description:
      "A graph, a tool call, and an LLM do not automatically add up to an agent. Here is the distinction I find useful.",
    date: "2026-06-22",
    displayDate: "June 22, 2026",
    category: "AI Agents",
    tags: ["AI Agents", "LangGraph", "LLMs"],
    readingTime: "5 min read",
    cover: "agent",
    featured: true,
    content: `
The word "agent" is doing a lot of work at the moment. Sometimes it means a chatbot with a tool. Sometimes it means a workflow with several prompts. Sometimes it means a system that can act over many steps toward an underspecified goal.

Those are not the same thing. The distinction matters because each design has different failure modes.

## Three ingredients

I find it useful to ask whether a system has three properties:

1. **A goal it is trying to achieve.** Not just a prompt to respond to, but an objective that can span multiple steps.
2. **The ability to act.** It can call tools, retrieve information, write files, or otherwise change the state of the world.
3. **A loop.** It can observe the result of an action and decide what to do next.

A single LLM call with a calculator tool is a useful function. It is not, in this sense, an agent. A fixed sequence of prompts is a workflow. It may be exactly the right engineering choice, but its control flow is authored by the developer rather than selected by the system.

## Explicit graphs are a feature

LangGraph appeals to me because it makes the control flow explicit. You define states and transitions. You can see where the system can branch, where it must stop, and which tools are available at each point.

That explicitness is not a limitation. It is a debugging surface. When an agent behaves strangely, you can inspect the state at each node rather than trying to reconstruct a single enormous prompt from logs.

A graph also forces a useful question: what is the model actually responsible for? If a deterministic function can handle a step reliably, letting the model improvise is often unnecessary risk.

## Autonomy is a spectrum

It helps to think in levels rather than binary categories:

- **Assisted:** the model suggests; a human acts.
- **Supervised:** the model acts within a bounded workflow; a human approves key steps.
- **Autonomous:** the model plans and acts with limited oversight.

Most production systems should live closer to the first two. Autonomy is not a virtue by itself. It is a trade between flexibility and the cost of checking what happened.

## The evaluation gap

Agents are harder to evaluate than classifiers because the path matters. A correct final answer produced by an unsafe or wasteful process is not obviously a success. A wrong answer that failed gracefully may be more informative than a lucky one.

I am increasingly interested in evaluation that records the trajectory: which tools were called, how many steps were taken, where the system looped, and whether it stopped for the right reason. Those signals are often more useful than a single pass/fail label.

The most agentic system is not always the best system. The best system is the one whose autonomy is proportionate to the problem, and whose behaviour remains legible when something goes wrong.
`,
  },
  {
    slug: "reproducibility-is-a-research-skill",
    title: "Reproducibility is a research skill, not cleanup work",
    description:
      "The least glamorous part of machine learning research is often the part that decides whether the result means anything.",
    date: "2026-05-11",
    displayDate: "May 11, 2026",
    category: "Machine Learning",
    tags: ["Reproducibility", "Research Methods", "Engineering"],
    readingTime: "5 min read",
    cover: "reproducible",
    content: `
Every research project eventually has a moment when the numbers stop agreeing with themselves. The result that looked stable yesterday is slightly different today. Nobody changed the model. Something else changed.

That moment is not usually a sign that the idea is wrong. It is a sign that the experiment has hidden state.

## The usual suspects

The reproducibility failures I have encountered tend to be ordinary:

- A random seed set in one script but not in the shared utility.
- A cached dataset that survived a preprocessing change.
- A notebook cell that was run out of order.
- A dependency version that resolved differently on a different machine.

None of these are exotic. All of them are invisible unless the workflow is designed to make them visible.

## What helps

The most useful changes are boring:

**Pin the environment.** Record the Python version, package versions, and hardware where relevant.

**Separate configuration from code.** Make the dataset, seed, model, and output directory explicit arguments rather than values buried in a notebook.

**Write one run manifest.** Next to the metrics, save the exact configuration and the code revision that produced them.

**Never overwrite outputs.** A run directory is cheap. A lost result is not.

**Make one command reproduce one figure.** If reproducing a figure takes five manual steps, it will eventually stop being reproducible.

## A result is a claim with a trail

In physics, an experimental result comes with an apparatus, a procedure, and an uncertainty budget. Machine learning experiments deserve a comparable trail. If I cannot point to the inputs that produced a number, I do not have a result I can defend. I have an anecdote with a decimal point.

This is not only an engineering concern. Reproducibility changes the kind of questions a researcher can ask. When experiments are cheap to rerun, it becomes easier to check whether a small improvement survives a different seed, a different split, or a slightly different evaluation. Robustness becomes part of the routine rather than an afterthought.

The work of making a pipeline reproducible is rarely celebrated in a paper. But it is one of the clearest expressions of scientific care.
`,
  },
  {
    slug: "reading-a-confusion-matrix-like-a-scientist",
    title: "Reading a confusion matrix like a scientist",
    description:
      "Accuracy tells you whether a model is often right. A confusion matrix tells you how it is wrong.",
    date: "2026-03-30",
    displayDate: "March 30, 2026",
    category: "Data Science",
    tags: ["Evaluation", "Data Science", "Scientific ML"],
    readingTime: "4 min read",
    cover: "evaluation",
    content: `
A confusion matrix is one of the simplest tools in machine learning, and one of the easiest to skim past. The diagonal looks reassuring. The off-diagonal cells are where the research question usually lives.

## Start with the errors, not the total

Suppose a binary classifier separates spiral galaxies from smooth ones. An accuracy of 90% sounds strong. But if 90% of the dataset is one class, a model that always predicts that class also achieves 90%. The number is technically true and practically empty.

The confusion matrix forces the asymmetry into view. Which class is being missed? Which class is being over-predicted? Are the errors balanced, or does the model have a systematic preference?

## Read the costs

Precision and recall are not abstract. They encode different costs. Missing a rare but important class may be worse than a false alarm. In a scientific setting, a false positive and a false negative may lead to different downstream analyses and different kinds of wasted effort.

That does not mean one metric is more scientific than another. It means the metric should follow from the question, not the other way around.

## Look for structure

A confusion matrix becomes more useful when you add context:

- **Per-class performance:** Which class is driving the overall result?
- **Confidence calibration:** When the model is wrong, is it confidently wrong?
- **Subgroup analysis:** Does performance hold across relevant slices of the data?
- **Qualitative examples:** What do the misclassified images look like?

This last point is often where the most interesting hypothesis appears. A model may be relying on an artefact in the image rather than the morphology itself. A confusion matrix can point to the pattern, but looking at examples is what turns it into an explanation.

## Report the shape of failure

A useful evaluation does not only answer "how often was the model right?" It answers "what kind of model is this, and where should I trust it?" The confusion matrix is a compact way to start that conversation.

The next time a result looks impressive, I try to find the off-diagonal. That is usually where the next experiment is hiding.
`,
  },
];

export const featuredBlogPosts = blogPosts.filter((post) => post.featured);

export function getPost(slug: string) {
  return blogPosts.find((post) => post.slug === slug);
}
